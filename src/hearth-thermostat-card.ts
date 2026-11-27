import { LitElement, html, nothing, type PropertyValues, type TemplateResult } from "lit";
import { repeat } from "lit/directives/repeat.js";
import {
  MODE_ORDER, activity, fanModeCall, formatTemperature, modeCall, modeLabel, nudge, powerCall, presetCall, readThermostat,
  sameTargets, settingName, temperatureCall, type Thermostat,
} from "./climate";
import { resolveConfig, type CardConfig, type ResolvedConfig } from "./config";
import { DialController } from "./dial";
import {
  FAN_MARKS, FAN_STOPS, FAN_TIMER_EVENT, UNTIL_OFF, fanDuration, fanMinutesLeft, fanRest, fanStopLabel, fanStopMark, fanTimeable,
  fanTimerMarker, fanTimerScript, nearestFanIndex, nestFanTimeout,
} from "./fan-timer";
import { RANGE_MS, historyRequest, historyStats, parseHistory, valueAt, type ClimateHistory, type HistoryRange } from "./history";
import { CHART, chartTime, historyChart } from "./history-chart";
import { MODE_ICONS, icon } from "./icons";
import { StopSlider } from "./stop-slider";
import { cardStyles } from "./styles";
import type { Hass, ServiceCall } from "./types";
import "./editor";

const COMMIT_DELAY_MS = 700;
const SETTLE_MS = 10_000;
/** How long a scripted fan timer has to fail before it counts as started; Home Assistant answers execute_script only when the script ends. */
const SCRIPT_START_MS = 1000;
/** A choice still unconfirmed after this long shows a spinner on its button. */
const SLOW_MS = 1500;
const DOCS = "https://github.com/zaintechsavvy/hearth-thermostat-card";

/** A choice shown before Home Assistant confirms it; `slow` once it has waited long enough to show a spinner. */
interface Want<T> { value: T; slow: boolean; sent: boolean }
interface FanChoice { mode: string; until: string | null }
interface Wants { mode?: Want<string>; preset?: Want<string>; fan?: Want<FanChoice> }
interface HistoryView { range: HistoryRange; data: ClimateHistory | null; loading: boolean; error: boolean }

const clock = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" });

const message = (cause: unknown, fallback: string) =>
  cause instanceof Error ? cause.message : typeof cause === "object" && cause && "message" in cause ? String(cause.message) : fallback;

/** The width the card picker's preview is drawn at before it is scaled to fit. */
const PREVIEW_WIDTH = 480;

export class HearthThermostatCard extends LitElement {
  static styles = cardStyles;

  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _draft: { state: true },
    _pending: { state: true },
    _error: { state: true },
    _fanDraft: { state: true },
    _fanUntil: { state: true },
    _wants: { state: true },
    _sheetOpen: { state: true },
    _historyOpen: { state: true },
    _history: { state: true },
    _hover: { state: true },
    _size: { state: true },
  };

  declare hass?: Hass;
  /** Inside Home Assistant's card picker, whose narrow slot would squash the card: there it is drawn at full width and scaled down. */
  private inPicker = false;
  declare private _config?: ResolvedConfig;
  declare private _draft: number[] | null;
  declare private _pending: boolean;
  declare private _error: string | null;
  /** The stop the fan slider is dragged to, before it is let go. */
  declare private _fanDraft: number | null;
  declare private _wants: Wants;
  /** When a timer this card just started ends, until Home Assistant reports it. */
  declare private _fanUntil: string | null;
  declare private _sheetOpen: boolean;
  declare private _historyOpen: boolean;
  declare private _history: HistoryView | null;
  declare private _hover: number | null;
  declare private _size: { width: number; height: number };

  private readonly dial = new DialController(this, (values, settled) => this.change(values, settled), direction => this.nudge(direction));
  private readonly fanSlider = new StopSlider(this, index => (this._fanDraft = index), index => this.commitFanStop(index));
  private fanShown = UNTIL_OFF;
  private historyLoad = 0;
  private commitTimer?: ReturnType<typeof setTimeout>;
  private settleTimer?: ReturnType<typeof setTimeout>;
  private clock?: ReturnType<typeof setInterval>;
  private lastOn: string | null = null;
  private resize?: ResizeObserver;

  constructor() {
    super();
    this._draft = null;
    this._pending = false;
    this._error = null;
    this._fanDraft = null;
    this._wants = {};
    this._historyOpen = false;
    this._history = null;
    this._hover = null;
    this._fanUntil = null;
    this._sheetOpen = false;
    this._size = { width: 0, height: 0 };
  }

  static getConfigElement() {
    return document.createElement("hearth-thermostat-card-editor");
  }

  static getStubConfig(hass: Hass): CardConfig {
    return { type: "custom:hearth-thermostat-card", entity: Object.keys(hass.states).find(id => id.startsWith("climate.")) ?? "" };
  }

  setConfig(config: CardConfig) {
    this._config = resolveConfig(config);
  }

  getCardSize() {
    return this._config?.layout === "arrows" ? 4 : 8;
  }

  getGridOptions() {
    return this._config?.layout === "arrows"
      ? { columns: 12, rows: 4, min_columns: 6, min_rows: 3 }
      : { columns: 12, rows: 8, min_columns: 6, min_rows: 6 };
  }

  connectedCallback() {
    super.connectedCallback();
    for (let node: Node | null = this; node && !this.inPicker; node = node.parentNode ?? (node as ShadowRoot).host ?? null) {
      if ((node as Element).localName === "hui-card-picker") this.inPicker = true;
    }
    this.clock = setInterval(() => this.fanRunning() && this.requestUpdate(), 10_000);
    this.resize = new ResizeObserver(([entry]) => {
      const { inlineSize: width, blockSize: height } = entry.borderBoxSize[0];
      if (Math.abs(width - this._size.width) > 1 || Math.abs(height - this._size.height) > 1) this._size = { width, height };
    });
    this.resize.observe(this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this.clock);
    clearTimeout(this.commitTimer);
    clearTimeout(this.settleTimer);
    this.resize?.disconnect();
    this.resize = undefined;
  }

  private get entityId() {
    return this._config!.entity;
  }

  protected shouldUpdate(changed: PropertyValues<this>) {
    if (changed.size !== 1 || !changed.has("hass")) return true;
    const before = changed.get("hass") as Hass | undefined;
    if (!before || !this._config || !this.hass) return true;
    const id = this.entityId;
    return [id, fanTimerMarker(id), nestFanTimeout(id)].some(key => before.states[key] !== this.hass!.states[key])
      || before.themes?.darkMode !== this.hass.themes?.darkMode;
  }

  protected willUpdate() {
    this.toggleAttribute("dark", this.hass?.themes?.darkMode === true);
    const entity = this._config && this.hass?.states[this.entityId];
    if (!entity) return;
    if (entity.state !== "off" && entity.state !== "unavailable" && entity.state !== "unknown") this.lastOn = entity.state;
    const targets = readThermostat(entity, this.hass!).targets;
    // A sent target stays on screen until the thermostat reports it, so the number doesn't flick back to the old one in between.
    if (this._draft && !this._pending && !this.commitTimer && sameTargets(this._draft, targets)) this._draft = null;
    if (this._fanUntil && entity.attributes.fan_mode !== "on" && !this._wants.fan) this._fanUntil = null;
    this.reconcile(readThermostat(entity, this.hass!));
  }

  private reported() {
    const entity = this.hass!.states[this.entityId];
    return entity ? readThermostat(entity, this.hass!, this._config!.name) : null;
  }

  /** The thermostat as Home Assistant reports it, with every choice still on its way laid over it. */
  private thermostat(): Thermostat | null {
    const t = this.reported();
    if (!t) return null;
    const { mode, preset, fan } = this._wants;
    return { ...t, mode: mode?.value ?? t.mode, preset: preset?.value ?? t.preset, fanMode: fan?.value.mode ?? t.fanMode };
  }

  /** Retires each sent choice once Home Assistant reports it. */
  private reconcile(t: Thermostat) {
    const { mode, preset, fan } = this._wants;
    const done = {
      mode: mode?.sent && mode.value === t.mode,
      preset: preset?.sent && preset.value === t.preset,
      fan: fan?.sent && fan.value.mode === t.fanMode,
    };
    if (!done.mode && !done.preset && !done.fan) return;
    this._wants = Object.fromEntries(Object.entries(this._wants).filter(([key]) => !done[key as keyof Wants]));
  }

  private drop(key: keyof Wants, entry: Want<unknown>) {
    if (this._wants[key] !== entry) return;
    const { [key]: _, ...rest } = this._wants;
    this._wants = rest;
  }

  /**
   * Shows a choice at once and sends it. A spinner appears on its button if it is still unconfirmed after a moment; a
   * failure puts back what Home Assistant reports and says why. A choice Home Assistant never reports gives way after a while.
   */
  private choose<K extends keyof Wants>(key: K, value: NonNullable<Wants[K]>["value"], action: () => Promise<unknown>) {
    const entry = { value, slow: false, sent: false } as Want<unknown>;
    this._error = null;
    this._wants = { ...this._wants, [key]: entry };
    const slow = setTimeout(() => {
      if (this._wants[key] !== entry) return;
      entry.slow = true;
      this._wants = { ...this._wants };
    }, SLOW_MS);
    action().then(() => {
      if (this._wants[key] !== entry) return;
      entry.sent = true;
      this._wants = { ...this._wants };
      const t = this.reported();
      if (t) this.reconcile(t);
      setTimeout(() => this.drop(key, entry), SETTLE_MS);
    }, cause => {
      this.drop(key, entry);
      this.fail(cause);
    }).finally(() => clearTimeout(slow));
  }

  private slow(key: keyof Wants) {
    return this._wants[key]?.slow === true;
  }

  private async call({ domain, service, data }: ServiceCall) {
    await this.hass!.callService(domain, service, data);
  }

  private fail(cause: unknown, fallback = "Home Assistant did not accept the change.") {
    this._error = message(cause, fallback);
  }

  /** A new set of targets from the dial, the keys or the arrows; `settled` once it is let go, which sends it after a pause. */
  private change(values: number[], settled: boolean) {
    const t = this.thermostat();
    if (!t) return;
    const targets = this._draft ?? t.targets;
    if (activity(t, targets).off || !targets.length) return;
    clearTimeout(this.commitTimer);
    clearTimeout(this.settleTimer);
    this.commitTimer = undefined;
    if (!sameTargets(values, targets)) this._draft = values;
    if (!settled) return;
    if (sameTargets(values, t.targets)) {
      this._draft = null;
      return;
    }
    const sum = (list: number[]) => list.reduce((total, value) => total + value, 0);
    this.pulse(sum(values) > sum(t.targets) ? 1 : -1);
    this.commitTimer = setTimeout(() => {
      this.commitTimer = undefined;
      void this.commit(values);
    }, COMMIT_DELAY_MS);
  }

  private nudge(direction: 1 | -1) {
    const t = this.thermostat();
    if (!t) return;
    const targets = this._draft ?? t.targets;
    if (targets.length) this.change(nudge(targets, direction, t), true);
  }

  private async commit(values: number[]) {
    this._pending = true;
    this._error = null;
    try {
      await this.call(temperatureCall(this.entityId, values));
      this.settleTimer = setTimeout(() => (this._draft = null), SETTLE_MS);
    } catch (cause) {
      this.fail(cause, "The thermostat did not accept the change.");
      this._draft = null;
    } finally {
      this._pending = false;
    }
  }

  private pulse(direction: 1 | -1) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const glow = this.renderRoot.querySelector<HTMLElement>(`.glow.flash.${direction > 0 ? "warm" : "cool"}`);
    const other = this.renderRoot.querySelector<HTMLElement>(`.glow.flash.${direction > 0 ? "cool" : "warm"}`);
    other?.getAnimations().forEach(animation => animation.cancel());
    glow?.getAnimations().forEach(animation => animation.cancel());
    glow?.animate([{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 0.6, offset: 0.45 }, { opacity: 0 }], { duration: 1900, easing: "ease-out" });
  }

  private moreInfo() {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: this.entityId }, bubbles: true, composed: true }));
  }

  private nativeFanTimer() {
    const id = this.entityId;
    return Boolean(this.hass!.services.nest?.set_fan_timer)
      && (this.hass!.entities?.[id]?.platform === "nest" || this.hass!.states[nestFanTimeout(id)] !== undefined);
  }

  private fanUntil(t: Thermostat) {
    if (t.fanMode !== "on") return null;
    const now = Date.now();
    const want = this._wants.fan;
    if (want) return want.value.until && Date.parse(want.value.until) > now ? want.value.until : null;
    return [this.hass!.states[nestFanTimeout(t.entityId)]?.state, this.hass!.states[fanTimerMarker(t.entityId)]?.state, this._fanUntil ?? undefined]
      .find(value => value && Date.parse(value) > now) ?? null;
  }

  private fanRunning() {
    const t = this._config && this.hass ? this.thermostat() : null;
    return t !== null && this.fanUntil(t) !== null;
  }

  /** Ends a timer started from here or from Hearth, so it does not turn the fan back later. */
  private async endFanTimer() {
    const marker = fanTimerMarker(this.entityId);
    this._fanUntil = null;
    if (!this.hass!.states[marker]) return;
    await Promise.all([
      this.hass!.callWS({ type: "fire_event", event_type: FAN_TIMER_EVENT, event_data: { entity_id: this.entityId } }).catch(() => {}),
      this.hass!.callApi("DELETE", `states/${marker}`).catch(() => {}),
    ]);
  }

  private setFan(mode: string) {
    this.choose("fan", { mode, until: null }, async () => {
      await this.endFanTimer();
      await this.call(fanModeCall(this.entityId, mode));
    });
  }

  /** Runs the fan for `minutes`, until it is turned off (`null`), or back to its resting mode (`0`), showing it at once. */
  private timeFan(t: Thermostat, minutes: number | null) {
    const rest = fanRest(t.fanModes);
    if (!rest) return;
    const until = minutes ? new Date(Date.now() + minutes * 60_000).toISOString() : null;
    this._fanDraft = null;
    this.choose("fan", { mode: minutes === 0 ? rest : "on", until }, () => this.runFan(t, minutes));
  }

  private commitFanStop(index: number) {
    this._fanDraft = null;
    const t = this.thermostat();
    if (t && index !== this.fanShown) this.timeFan(t, FAN_STOPS[index]);
  }

  /**
   * Runs the fan for `minutes`, until turned off (`null`), or stops it (`0`). Nest times its fan itself. Elsewhere Home
   * Assistant runs a script that waits, then turns the fan back; it outlasts this page, but not a restart of Home Assistant.
   */
  private async runFan(t: Thermostat, minutes: number | null) {
    const rest = fanRest(t.fanModes);
    if (!rest) return;
    const native = this.nativeFanTimer();
    if (minutes && !native && this.hass!.user?.is_admin === false) {
      throw new Error("A fan timer needs a Home Assistant administrator account.");
    }
    await this.endFanTimer();
    if (minutes === 0) return this.call(fanModeCall(t.entityId, rest));
    if (minutes === null) return this.call(fanModeCall(t.entityId, "on"));
    const until = new Date(Date.now() + minutes * 60_000).toISOString();
    if (native) {
      await this.hass!.callService("nest", "set_fan_timer", { entity_id: t.entityId, duration: { minutes } });
      this._fanUntil = until;
      return;
    }
    await this.call(fanModeCall(t.entityId, "on"));
    const before = this.reported()?.fanMode;
    const script = this.hass!.callWS({ type: "execute_script", sequence: fanTimerScript(t.entityId, minutes, before && before !== "on" ? before : rest) });
    script.catch(() => {});
    const failed = await Promise.race([script.then(() => null, (cause: unknown) => cause ?? new Error()), new Promise(resolve => setTimeout(() => resolve(null), SCRIPT_START_MS))]);
    if (failed) {
      const unauthorized = typeof failed === "object" && (failed as { code?: string }).code === "unauthorized";
      throw new Error(unauthorized
        ? "The fan is on, but a timer needs a Home Assistant administrator to turn it off again."
        : "The fan is on, but Home Assistant could not start the timer to turn it off again.");
    }
    this._fanUntil = until;
    await this.hass!.callApi("POST", `states/${fanTimerMarker(t.entityId)}`, {
      state: until, attributes: { device_class: "timestamp", friendly_name: "Hearth fan timer" },
    }).catch(() => {});
  }

  /** Opens a popover under the button that toggles it, or above it when there is no room below. */
  private flipPopover(selector: string, open: boolean, event: Event) {
    const popover = this.renderRoot.querySelector<HTMLElement>(selector);
    if (!popover) return;
    if (open) return popover.hidePopover();
    popover.showPopover();
    this.place(popover, (event.currentTarget as HTMLElement).getBoundingClientRect());
  }

  private place(popover: HTMLElement, anchor: DOMRect) {
    const width = popover.offsetWidth, height = popover.offsetHeight;
    const below = anchor.bottom + 8;
    popover.style.top = `${below + height > innerHeight - 8 ? Math.max(8, anchor.top - 8 - height) : below}px`;
    popover.style.left = `${Math.min(Math.max(8, anchor.right + 4 - width), innerWidth - width - 8)}px`;
  }

  /** Loads the history before the popover opens, so it is placed at its full size. */
  private async toggleHistory(event: Event) {
    const popover = this.renderRoot.querySelector<HTMLElement>(".history");
    if (!popover) return;
    if (this._historyOpen) return popover.hidePopover();
    const anchor = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const loading = this.loadHistory(this._history?.range ?? "24h");
    await this.updateComplete;
    popover.showPopover();
    this.place(popover, anchor);
    await loading;
  }

  private async loadHistory(range: HistoryRange) {
    const load = ++this.historyLoad;
    const now = Date.now();
    this._hover = null;
    this._history = { range, data: this._history?.range === range ? this._history.data : null, loading: true, error: false };
    try {
      const result = await this.hass!.callWS<Record<string, Parameters<typeof parseHistory>[0]>>(historyRequest(this.entityId, range, now));
      if (load === this.historyLoad) this._history = { range, data: parseHistory(result[this.entityId], now - RANGE_MS[range], now), loading: false, error: false };
    } catch {
      if (load === this.historyLoad) this._history = { range, data: null, loading: false, error: true };
    }
  }

  private chips(label: string, value: string | null, options: string[], disabled: boolean, format: (option: string) => string, choose: (option: string) => void, busy = false) {
    return html`
      <div class="group">
        <span class="label">${label}</span>
        <div role="radiogroup" aria-label=${label} class="chips">
          ${options.map(option => html`
            <button type="button" role="radio" class="chip" aria-checked=${option === value ? "true" : "false"} ?disabled=${disabled}
              aria-busy=${busy && option === value ? "true" : nothing} @click=${() => option !== value && choose(option)}>
              <span class="check" aria-hidden="true">${busy && option === value ? html`<span class="spin"></span>` : icon("check", 14, 2.25)}</span>${format(option)}
            </button>`)}
        </div>
      </div>
    `;
  }

  private renderFan(t: Thermostat) {
    const disabled = !t.available;
    const busy = this.slow("fan");
    if (!fanTimeable(t.fanModes)) return this.chips("Fan", t.fanMode, t.fanModes, disabled, settingName, mode => this.setFan(mode), busy);
    const rest = fanRest(t.fanModes)!;
    const options = [rest, "on", ...t.fanModes.filter(mode => mode !== rest && mode !== "on")];
    const label = (option: string) => option === "on" ? "On" : settingName(option);
    const choose = (option: string) => option === "on" ? this.timeFan(t, null) : option === rest ? this.timeFan(t, 0) : this.setFan(option);
    const chips = this.chips("Fan", t.fanMode, options, disabled, label, choose, busy);
    if (t.fanMode !== "on") return html`<div class="fan">${chips}</div>`;

    const until = this.fanUntil(t);
    const left = until ? fanMinutesLeft(until) : null;
    const native = this.nativeFanTimer();
    this.fanShown = left !== null ? nearestFanIndex(left) : UNTIL_OFF;
    const draft = this._fanDraft;
    const index = draft ?? this.fanShown;
    const minutes = draft === null ? null : FAN_STOPS[draft];
    const value = draft !== null ? fanStopLabel(draft) : left !== null ? fanDuration(left) : fanStopLabel(UNTIL_OFF);
    const forever = native ? "Nest stops it after 12 hours" : "No timer";
    const detail = draft !== null
      ? minutes === null ? forever : `Off at ${clock.format(Date.now() + minutes * 60_000)}`
      : until ? `Off at ${clock.format(Date.parse(until))}` : forever;

    return html`
      <div class="fan">
        ${chips}
        <div class="run">
          <div class="run-value" aria-live="polite">
            <output>${value}</output>
            <span>${detail}</span>
          </div>
          ${this.fanSlider.render({
            label: "Run the fan for", count: FAN_STOPS.length, index, disabled, valueText: fanStopLabel, marks: FAN_MARKS, markText: fanStopMark,
          })}
        </div>
        ${left !== null && !native
          ? html`<p class="note">Home Assistant turns the fan back when time is up. If Home Assistant restarts before then, the fan stays on.</p>`
          : nothing}
      </div>
    `;
  }

  private renderHistory(t: Thermostat) {
    const view = this._history;
    const data = view?.data ?? null;
    const format = (value: number | null | undefined) => value === null || value === undefined ? "—" : `${formatTemperature(Math.round(value * 10) / 10)}°`;
    const stats = data ? historyStats(data.current) : null;
    const range = view?.range ?? "24h";
    const empty = data !== null && !data.current.some(point => point.v !== null);
    const hover = this._hover;
    const when = new Intl.DateTimeFormat(undefined, range === "24h" ? { hour: "numeric", minute: "2-digit" } : { weekday: "short", hour: "numeric", minute: "2-digit" });
    const target = (at: number) => data?.targets.map(points => valueAt(points, at)).filter(v => v !== null).map(v => formatTemperature(v!)).join("–");
    const scrub = (event: PointerEvent) => {
      if (!data) return;
      const box = (event.currentTarget as SVGElement).getBoundingClientRect();
      this._hover = chartTime((event.clientX - box.left) / box.width, data);
    };

    return html`
      <div class="history-head">
        <h3>Temperature</h3>
        <div class="segmented" role="radiogroup" aria-label="Range">
          ${(["24h", "7d"] as const).map(option => html`
            <button type="button" role="radio" aria-checked=${option === range ? "true" : "false"}
              @click=${() => option !== range && this.loadHistory(option)}>${option === "24h" ? "Day" : "Week"}</button>`)}
        </div>
      </div>
      <dl class="stats">
        <div><dt>Now</dt><dd>${format(t.current)}</dd></div>
        <div><dt>Low</dt><dd>${format(stats?.low)}</dd></div>
        <div><dt>Average</dt><dd>${format(stats?.average)}</dd></div>
        <div><dt>High</dt><dd>${format(stats?.high)}</dd></div>
      </dl>
      <div class="chart" ?data-loading=${view?.loading === true}>
        <p class="scrub" aria-hidden="true">${hover !== null && data ? `${when.format(hover)} · ${format(valueAt(data.current, hover))}${target(hover) ? ` · target ${target(hover)}°` : ""}` : ""}</p>
        ${data && !empty ? html`
          <svg viewBox="0 0 ${CHART.width} ${CHART.height}" role="img"
            aria-label=${`${t.name} temperature over the last ${range === "24h" ? "day" : "week"}${stats ? `: low ${format(stats.low)}, high ${format(stats.high)}` : ""}`}
            @pointermove=${scrub} @pointerdown=${scrub} @pointerleave=${() => (this._hover = null)}>
            ${historyChart(data, { format: formatTemperature, hover })}
          </svg>`
        : html`<p class="chart-note">${view?.error ? "History is unavailable right now."
          : view?.loading || !view ? html`<span class="spin"></span>Loading history`
          : "No readings yet. They fill in as the temperature changes."}</p>`}
      </div>
      <div class="history-foot">
        <span class="legend"><i class="key room"></i>Room${data?.targets.length ? html`<i class="key target"></i>Target` : nothing}</span>
        <button type="button" class="link" @click=${this.moreInfo}>Open in Home Assistant</button>
      </div>
    `;
  }

  private rolling(text: string) {
    const chars = [...text].reverse().map((char, index) => ({ char, key: `${index}` }));
    return html`<span class="number" aria-hidden="true">${repeat(chars.reverse(), ({ key }) => key, ({ char }) => /\d/.test(char)
      ? html`<span class="slot"><span class="strip" style="transform: translateY(-${Number(char)}em)">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(digit => html`<span>${digit}</span>`)}</span></span>`
      : html`<span>${char}</span>`)}</span>`;
  }

  private reading(targets: number[], unit: string) {
    const text = targets.length ? targets.map(formatTemperature).join("–") : "--";
    return html`<p class="reading" ?data-range=${targets.length === 2} aria-label=${targets.length ? `Target ${text}°${unit}` : "No target"}>
      ${this.rolling(text)}<span class="degree" aria-hidden="true">°</span></p>`;
  }

  protected render() {
    if (!this._config || !this.hass) return nothing;
    const config = this._config;
    const t = this.thermostat();
    if (!t) return html`<ha-card><p class="warning">Entity not available: ${config.entity}</p></ha-card>`;

    const targets = this._draft ?? t.targets;
    const act = activity(t, targets);
    const dial = config.layout === "dial";
    const scaled = this.inPicker && this._size.width > 0 && this._size.width < PREVIEW_WIDTH;
    const width = scaled ? PREVIEW_WIDTH : this._size.width;
    const wide = dial && !scaled && this._size.height > 0 && this._size.width / this._size.height > 1.45;
    const range = { min: t.min, max: t.max, step: t.step };
    const until = config.show_fan ? this.fanUntil(t) : null;
    const fanLeft = until ? fanMinutesLeft(until) : null;
    const fanNote = !config.show_fan ? null : fanLeft !== null ? `Fan · ${fanDuration(fanLeft)} left` : fanTimeable(t.fanModes) && t.fanMode === "on" ? "Fan on" : null;
    const humidity = config.show_humidity && t.humidity !== null ? `${Math.round(t.humidity)}%` : null;
    const indoor = t.current === null ? null : `Indoor ${formatTemperature(t.current)}°${humidity ? ` · ${humidity}` : ""}`;
    const status = t.available ? [act.action, indoor].filter(Boolean).join(" · ") : act.action;
    const modes = MODE_ORDER.filter(mode => t.modes.includes(mode));
    const canPower = t.modes.includes("off") && modes.length > 0;
    const presets = config.show_presets && t.presets.length > 0;
    const fans = config.show_fan && t.fanModes.length > 0;
    const modesWidth = modes.reduce((total, mode) => total + 52 + modeLabel(mode, t.modes).length * 7.5, 0);
    const iconModes = width > 0 && width - 48 < modesWidth;
    const setMode = (mode: string) => this.choose("mode", mode, () => this.call(modeCall(t.entityId, mode)));
    const modeBusy = this.slow("mode");
    const shimmer = (text: string) => html`<span class="shimmer" ?data-active=${this._pending}>${text}</span>`;
    const targetText = targets.map(formatTemperature).join("–");

    const fanLine = fanNote ? html`<span class="fan-note">${icon("fan", 13)}${fanNote}</span>` : nothing;
    const errorLine = this._error ? html`<p class="status error" role="alert">${this._error}</p>` : nothing;
    const statusLine = this._error ? errorLine
      : html`<p class="status" aria-live="polite">${shimmer(this._pending && targets.length ? `Setting to ${targetText}°` : status)}</p>`;

    const body: TemplateResult = dial ? html`
      <div class="dial-body">
        <div class="dial-area">
          ${this.dial.render({
            name: t.name, unit: t.unit, values: targets, current: t.current, range, tone: act.tone,
            active: act.heating || act.cooling, disabled: act.off || !targets.length, format: formatTemperature,
          }, html`
            <span class="action">${shimmer(this._pending ? "Setting" : act.action)}</span>
            ${this.reading(targets, t.unit)}
            ${!wide && indoor ? html`<span class="indoor-line">${indoor}</span>` : nothing}
            ${!wide ? fanLine : nothing}
          `)}
        </div>
        ${wide ? html`
          <div class="side">
            ${t.current !== null ? html`<span class="caption">Indoor</span><p class="indoor">${formatTemperature(t.current)}<span class="degree">°</span></p>` : nothing}
            ${humidity ? html`<p class="status">Humidity ${humidity}</p>` : nothing}
            ${fanLine}${errorLine}
          </div>` : errorLine}
      </div>
    ` : html`
      <div class="arrows">
        <button type="button" class="step" data-dir="down" ?disabled=${act.off || !targets.length || targets[0] <= t.min}
          @click=${() => this.nudge(-1)} aria-label="Lower temperature">${icon("down", 30)}</button>
        <div class="readout">${this.reading(targets, t.unit)}${statusLine}${fanLine}</div>
        <button type="button" class="step" data-dir="up" ?disabled=${act.off || !targets.length || targets[targets.length - 1] >= t.max}
          @click=${() => this.nudge(1)} aria-label="Raise temperature">${icon("up", 30)}</button>
      </div>
    `;

    return html`
      <ha-card ?data-off=${act.off} ?data-wide=${wide} data-tone=${act.tone} data-layout=${config.layout} style=${scaled ? `width: ${PREVIEW_WIDTH}px; zoom: ${this._size.width / PREVIEW_WIDTH}` : nothing}>
        <span class="glow rest warm" ?data-on=${act.heating} aria-hidden="true"></span>
        <span class="glow rest cool" ?data-on=${act.cooling} aria-hidden="true"></span>
        <span class="glow flash warm" aria-hidden="true"></span>
        <span class="glow flash cool" aria-hidden="true"></span>

        <header>
          <h2 class="name">${t.name}</h2>
          <span class="end">
            <button type="button" class="icon-button" aria-haspopup="dialog" aria-expanded=${this._historyOpen ? "true" : "false"}
              @click=${this.toggleHistory} aria-label=${`${t.name} temperature history`} title="History">${icon("history")}</button>
            ${presets || fans ? html`
              <button type="button" class="icon-button" aria-haspopup="dialog" aria-expanded=${this._sheetOpen ? "true" : "false"}
                @click=${(event: Event) => this.flipPopover(".sheet", this._sheetOpen, event)} aria-label=${`${t.name} presets and fan`} title="Presets and fan">${icon("options")}</button>` : nothing}
            <span class="unit">°${t.unit}</span>
            ${canPower ? html`
              <button type="button" class="icon-button" aria-pressed=${act.off ? "false" : "true"} title=${t.mode === "off" ? "Turn on" : "Turn off"}
                aria-label=${t.mode === "off" ? `Turn ${t.name} on` : `Turn ${t.name} off`}
                @click=${() => setMode(String(powerCall(t, this.lastOn).data.hvac_mode))}>${icon("power")}</button>` : nothing}
          </span>
        </header>

        ${body}

        ${config.show_modes && modes.length > 1 ? html`
          <div role="radiogroup" aria-label="Mode" class="modes" ?data-icons=${iconModes}>
            ${modes.map(mode => html`
              <button type="button" role="radio" class="mode" data-mode=${mode} aria-checked=${t.mode === mode ? "true" : "false"}
                aria-busy=${modeBusy && t.mode === mode ? "true" : nothing}
                aria-label=${modeLabel(mode, t.modes)} title=${modeLabel(mode, t.modes)} @click=${() => t.mode !== mode && setMode(mode)}>
                ${modeBusy && t.mode === mode ? html`<span class="spin"></span>` : icon(MODE_ICONS[mode] ?? "auto", 18)}<span>${modeLabel(mode, t.modes)}</span>
              </button>`)}
          </div>` : nothing}

        ${presets || fans ? html`
          <div class="sheet" popover="auto" role="dialog" aria-label=${`${t.name} presets and fan`}
            @toggle=${(event: ToggleEvent) => (this._sheetOpen = event.newState === "open")}>
            ${presets ? this.chips("Preset", t.preset, t.presets, !t.available, settingName,
              preset => this.choose("preset", preset, () => this.call(presetCall(t.entityId, preset))), this.slow("preset")) : nothing}
            ${fans ? this.renderFan(t) : nothing}
            ${this._sheetOpen ? errorLine : nothing}
          </div>` : nothing}

        <div class="history" popover="auto" role="dialog" aria-label=${`${t.name} temperature history`}
          @toggle=${(event: ToggleEvent) => (this._historyOpen = event.newState === "open")}>
          ${this._history ? this.renderHistory(t) : nothing}
        </div>
      </ha-card>
    `;
  }
}

customElements.define("hearth-thermostat-card", HearthThermostatCard);

declare global {
  interface Window { customCards?: Array<Record<string, unknown>> }
  interface HTMLElementTagNameMap { "hearth-thermostat-card": HearthThermostatCard }
}

window.customCards = window.customCards ?? [];
window.customCards.push({
  type: "hearth-thermostat-card",
  name: "Hearth Thermostat",
  description: "A thermostat with a draggable dial, modes, presets and a fan timer.",
  preview: true,
  documentationURL: DOCS,
});
