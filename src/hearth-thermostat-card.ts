import { LitElement, html, nothing, type PropertyValues, type TemplateResult } from "lit";
import { repeat } from "lit/directives/repeat.js";
import {
  MODE_ORDER, activity, fanModeCall, formatTemperature, modeCall, modeLabel, nudge, powerCall, presetCall, readThermostat,
  sameTargets, settingName, temperatureCall, type Thermostat,
} from "./climate";
import { LAYOUT_SIZES, resolveConfig, type CardConfig, type ResolvedConfig } from "./config";
import { DialController } from "./dial";
import {
  FAN_MARKS, FAN_OFF, FAN_STOPS, FAN_TIMER_EVENT, fanDuration, fanMinutesLeft, fanRest, fanStopFor, fanStopLabel, fanStopMark, fanTimeable,
  FAN_TIMER_KEY, fanTimerScript, nestFanTimeout,
} from "./fan-timer";
import { RANGE_MS, historyPath, historyRequest, historyStats, parseHistory, valueAt, type ClimateHistory, type HistoryRange, type HistoryRows } from "./history";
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
interface HistoryView { range: HistoryRange; data: ClimateHistory | null; loading: boolean; error: string | null }

const clock = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" });

/** What went wrong, from an Error, a WebSocket error (`code`, `message`) or a failed REST call (`status_code`, `body`). */
const message = (cause: unknown, fallback: string) => {
  if (cause instanceof Error) return cause.message || fallback;
  if (typeof cause !== "object" || !cause) return fallback;
  const { message: text, code, status_code: status, body } = cause as Record<string, unknown>;
  const detail = typeof text === "string" && text ? text : typeof body === "object" && body && "message" in body ? String(body.message) : null;
  return [status ? `HTTP ${status}` : code ? String(code) : null, detail].filter(Boolean).join(": ") || fallback;
};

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
  private timerReadFor?: string;
  declare private _sheetOpen: boolean;
  declare private _historyOpen: boolean;
  declare private _history: HistoryView | null;
  declare private _hover: number | null;
  declare private _size: { width: number; height: number };

  private readonly dial = new DialController(this, (values, settled) => this.change(values, settled), direction => this.nudge(direction));
  private readonly fanSlider = new StopSlider(this, index => (this._fanDraft = index), index => this.commitFanStop(index));
  private fanShown = FAN_OFF;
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
    return LAYOUT_SIZES[this._config?.layout ?? "wide"].cardSize;
  }

  getGridOptions() {
    return LAYOUT_SIZES[this._config?.layout ?? "wide"].grid;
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
    return [id, nestFanTimeout(id)].some(key => before.states[key] !== this.hass!.states[key])
      || before.themes?.darkMode !== this.hass.themes?.darkMode;
  }

  protected willUpdate() {
    this.toggleAttribute("dark", this.hass?.themes?.darkMode === true);
    const entity = this._config && this.hass?.states[this.entityId];
    if (!entity) return;
    if (this.timerReadFor !== this.entityId) {
      this.timerReadFor = this.entityId;
      void this.readFanUntil();
    }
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

  /** Pulses the warm light for a raise and the cool one for a drop, each picking up from wherever a previous pulse left it. */
  private pulse(direction: 1 | -1) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [glow, other] = (direction > 0 ? ["warm", "cool"] : ["cool", "warm"])
      .map(tone => this.renderRoot.querySelector<HTMLElement>(`.glow.flash.${tone}`));
    if (!glow || !other) return;
    const restart = (element: HTMLElement) => {
      const from = Number(getComputedStyle(element).opacity);
      element.getAnimations().forEach(animation => animation.cancel());
      return from;
    };
    const fading = restart(other);
    if (fading > 0) other.animate([{ opacity: fading }, { opacity: 0 }], { duration: 400, easing: "ease-out" });
    glow.animate([{ opacity: restart(glow) }, { opacity: 1, offset: 0.1 }, { opacity: 0.6, offset: 0.45 }, { opacity: 0 }], { duration: 1900, easing: "ease-out" });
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
    return [this.hass!.states[nestFanTimeout(t.entityId)]?.state, this._fanUntil ?? undefined]
      .find(value => value && Date.parse(value) > now) ?? null;
  }

  private fanRunning() {
    const t = this._config && this.hass ? this.thermostat() : null;
    return t !== null && this.fanUntil(t) !== null;
  }

  /** Ends a timer started from here or from Hearth, so it does not turn the fan back later. */
  private async endFanTimer() {
    this._fanUntil = null;
    await Promise.all([
      this.hass!.callWS({ type: "fire_event", event_type: FAN_TIMER_EVENT, event_data: { entity_id: this.entityId } }).catch(() => {}),
      this.keepFanUntil(null),
    ]);
  }

  /** Keeps or clears this entity's scripted timer end in the person's frontend data. */
  private async keepFanUntil(until: string | null) {
    const id = this.entityId;
    try {
      const { value } = await this.hass!.callWS<{ value?: Record<string, string> | null }>({ type: "frontend/get_user_data", key: FAN_TIMER_KEY });
      const now = Date.now();
      const kept = Object.fromEntries(Object.entries(value ?? {}).filter(([key, end]) => key !== id && Date.parse(end) > now));
      await this.hass!.callWS({ type: "frontend/set_user_data", key: FAN_TIMER_KEY, value: until ? { ...kept, [id]: until } : kept });
    } catch {
      // Without frontend data the countdown lasts for this page only; the timer itself still runs in Home Assistant.
    }
  }

  /** Picks up a scripted timer started earlier, on this device or another, after a reload. */
  private async readFanUntil() {
    try {
      const { value } = await this.hass!.callWS<{ value?: Record<string, string> | null }>({ type: "frontend/get_user_data", key: FAN_TIMER_KEY });
      const until = value?.[this.entityId];
      if (until && Date.parse(until) > Date.now() && this.hass!.states[this.entityId]?.attributes.fan_mode === "on") this._fanUntil = until;
    } catch {
      // No frontend data: the fan's own state is all there is to show.
    }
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
    await this.keepFanUntil(until);
  }

  /** Opens a popover from the button that toggles it. */
  private flipPopover(selector: string, open: boolean, event: Event) {
    const popover = this.renderRoot.querySelector<HTMLElement>(selector);
    if (!popover) return;
    if (open) return popover.hidePopover();
    popover.showPopover();
    this.place(popover, (event.currentTarget as HTMLElement).getBoundingClientRect());
  }

  /**
   * Puts a popover below its button, or above it when it does not fit below and there is more room above. It is capped
   * to that room and scrolls inside, and it is pinned by the edge next to the button, so content that grows later grows
   * away from the button instead of off the screen. With little room either way it takes the whole height of the window.
   */
  private place(popover: HTMLElement, anchor: DOMRect) {
    const gap = 8, margin = 8, least = 200;
    const below = innerHeight - anchor.bottom - gap - margin;
    const above = anchor.top - gap - margin;
    popover.style.maxHeight = "none";
    const height = popover.offsetHeight, width = popover.offsetWidth;
    const down = height <= below || below >= above;
    const room = down ? below : above;
    const style = room < Math.min(least, height)
      ? { top: `${margin}px`, bottom: "auto", maxHeight: `${innerHeight - 2 * margin}px` }
      : down
        ? { top: `${anchor.bottom + gap}px`, bottom: "auto", maxHeight: `${room}px` }
        : { top: "auto", bottom: `${innerHeight - anchor.top + gap}px`, maxHeight: `${room}px` };
    Object.assign(popover.style, style);
    popover.style.left = `${Math.min(Math.max(margin, anchor.right + 4 - width), innerWidth - width - margin)}px`;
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

  /** Reads the history over the WebSocket, then over REST if that fails or has nothing; the error says what each answered. */
  private async loadHistory(range: HistoryRange) {
    const load = ++this.historyLoad;
    const now = Date.now();
    const id = this.entityId;
    this._hover = null;
    this._history = { range, data: this._history?.range === range ? this._history.data : null, loading: true, error: null };
    const errors: string[] = [];
    let rows: HistoryRows | undefined;
    try {
      rows = (await this.hass!.callWS<Record<string, HistoryRows>>(historyRequest(id, range, now)))[id];
    } catch (cause) {
      errors.push(`WebSocket: ${message(cause, "no answer")}`);
    }
    if (!rows?.length) {
      try {
        rows = (await this.hass!.callApi<HistoryRows[]>("GET", historyPath(id, range, now)))[0] ?? rows;
        errors.length = 0;
      } catch (cause) {
        errors.push(`REST: ${message(cause, "no answer")}`);
      }
    }
    if (load !== this.historyLoad) return;
    const failed = errors.length > 0 && !rows;
    this._history = { range, data: failed ? null : parseHistory(rows, now - RANGE_MS[range], now), loading: false, error: failed ? errors.join(" · ") : null };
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
    const others = t.fanModes.filter(mode => mode !== rest && mode !== "on");
    const until = this.fanUntil(t);
    const left = until ? fanMinutesLeft(until) : null;
    const native = this.nativeFanTimer();
    this.fanShown = fanStopFor(t.fanMode, left);
    const draft = this._fanDraft;
    const index = draft ?? this.fanShown;
    const minutes = FAN_STOPS[index];
    const value = draft === null && left !== null ? fanDuration(left) : fanStopLabel(index);
    const ends = draft === null ? until && Date.parse(until) : minutes ? Date.now() + minutes * 60_000 : null;
    const detail = ends ? `Off at ${clock.format(ends)}` : minutes === null && native ? "Nest stops it after 12 hours" : "\u00a0";

    return html`
      <div class="fan">
        <div class="run">
          <span class="label">Fan</span>
          <div class="run-value" aria-live="polite">
            <output>${busy ? html`<span class="spin"></span>` : nothing}${value}</output>
            <span>${detail}</span>
          </div>
          ${this.fanSlider.render({
            label: "Fan", count: FAN_STOPS.length, index, disabled, valueText: fanStopLabel, marks: FAN_MARKS, markText: fanStopMark,
          })}
        </div>
        ${others.length ? this.chips("Fan speed", t.fanMode, others, disabled, settingName, mode => this.setFan(mode), busy) : nothing}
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
        : html`<div class="chart-note">${view?.error ? html`
            <p>History is unavailable right now.</p>
            <small>${view.error}</small>
            <button type="button" class="link" @click=${() => this.loadHistory(range)}>Try again</button>`
          : view?.loading || !view ? html`<p><span class="spin"></span>Loading history</p>`
          : html`<p>No history for the ${range === "24h" ? "last day" : "last week"} yet${t.current !== null ? html`. It is ${format(t.current)} now` : nothing}.</p>
            <small>Readings fill in as Home Assistant records the temperature.</small>`}</div>`}
      </div>
      <div class="history-foot">
        <span class="legend"><i class="key room"></i>Room${data?.targets.length ? html`<i class="key target"></i>Target` : nothing}</span>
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
    const layout = config.layout;
    const dial = layout === "large" || layout === "wide_large";
    const stacked = layout === "wide_large";
    const scaled = this.inPicker && this._size.width > 0 && this._size.width < PREVIEW_WIDTH;
    const width = scaled ? PREVIEW_WIDTH : this._size.width;
    const wide = layout === "large" && !scaled && this._size.height > 0 && this._size.width / this._size.height > 1.45;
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
    const modesWidth = modes.reduce((total, mode) => total + 50 + modeLabel(mode, t.modes).length * 7.5, 0);
    const iconModes = width > 0 && width - 48 < modesWidth;
    const setMode = (mode: string) => this.choose("mode", mode, () => this.call(modeCall(t.entityId, mode)));
    const modeBusy = this.slow("mode");
    const shimmer = (text: string) => html`<span class="shimmer" ?data-active=${this._pending}>${text}</span>`;
    const targetText = targets.map(formatTemperature).join("–");

    const fanLine = fanNote ? html`<span class="fan-note">${icon("fan", 13)}${fanNote}</span>` : nothing;
    const errorLine = this._error ? html`<p class="status error" role="alert">${this._error}</p>` : nothing;
    const setting = this._pending && targets.length ? `Setting to ${targetText}°` : null;
    const statusLine = this._error ? errorLine
      : html`<p class="status" aria-live="polite">${shimmer(setting ?? status)}</p>`;
    const power = canPower ? html`
      <button type="button" class="icon-button power" aria-pressed=${act.off ? "false" : "true"} title=${t.mode === "off" ? "Turn on" : "Turn off"}
        aria-label=${t.mode === "off" ? `Turn ${t.name} on` : `Turn ${t.name} off`}
        @click=${() => setMode(String(powerCall(t, this.lastOn).data.hvac_mode))}>${icon("power")}</button>` : nothing;
    const glows = html`
      <span class="glow rest warm" ?data-on=${act.heating} ?data-hint=${!act.heating && act.tone === "warm"} aria-hidden="true"></span>
      <span class="glow rest cool" ?data-on=${act.cooling} ?data-hint=${!act.cooling && act.tone === "cool"} aria-hidden="true"></span>
      <span class="glow flash warm" aria-hidden="true"></span>
      <span class="glow flash cool" aria-hidden="true"></span>`;
    const cardStyle = scaled ? `width: ${PREVIEW_WIDTH}px; zoom: ${this._size.width / PREVIEW_WIDTH}` : nothing;
    const step = (direction: 1 | -1) => direction > 0
      ? act.off || !targets.length || targets[targets.length - 1] >= t.max
      : act.off || !targets.length || targets[0] <= t.min;

    if (layout === "compact") {
      const state = setting ?? (t.available && t.current !== null ? `${act.action} · Indoor ${formatTemperature(t.current)}°` : act.action);
      return html`
        <ha-card ?data-off=${act.off} data-tone=${act.tone} data-layout="compact" data-surface=${config.surface} style=${cardStyle}>
          ${glows}
          <div class="compact-top">${this.reading(targets, t.unit)}${power}</div>
          <div class="compact-text">
            <h2 class="name">${t.name}</h2>
            ${this._error ? errorLine : html`<p class="status" aria-live="polite">${shimmer(state)}</p>`}
          </div>
          <div class="adjust-row">
            <button type="button" class="adjust" ?disabled=${step(-1)} @click=${() => this.nudge(-1)} aria-label="Lower temperature">${icon("minus", 18, 2)}</button>
            <button type="button" class="adjust" ?disabled=${step(1)} @click=${() => this.nudge(1)} aria-label="Raise temperature">${icon("plus", 18, 2)}</button>
          </div>
        </ha-card>
      `;
    }

    const modeRow = config.show_modes && modes.length > 1 ? html`
      <div role="radiogroup" aria-label="Mode" class="modes" ?data-icons=${!stacked && iconModes}>
        ${modes.map(mode => html`
          <button type="button" role="radio" class="mode" data-mode=${mode} aria-checked=${t.mode === mode ? "true" : "false"}
            aria-busy=${modeBusy && t.mode === mode ? "true" : nothing}
            aria-label=${modeLabel(mode, t.modes)} title=${modeLabel(mode, t.modes)} @click=${() => t.mode !== mode && setMode(mode)}>
            ${modeBusy && t.mode === mode ? html`<span class="spin"></span>` : icon(MODE_ICONS[mode] ?? "auto", 16)}<span>${modeLabel(mode, t.modes)}</span>
          </button>`)}
      </div>` : nothing;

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
          </div>` : nothing}
        ${stacked ? modeRow : nothing}
        ${wide ? nothing : errorLine}
      </div>
    ` : html`
      <div class="arrows">
        <button type="button" class="step" data-dir="down" ?disabled=${step(-1)}
          @click=${() => this.nudge(-1)} aria-label="Lower temperature">${icon("down", 28, 1.5)}</button>
        <div class="readout">${this.reading(targets, t.unit)}${statusLine}${fanLine}</div>
        <button type="button" class="step" data-dir="up" ?disabled=${step(1)}
          @click=${() => this.nudge(1)} aria-label="Raise temperature">${icon("up", 28, 1.5)}</button>
      </div>
    `;

    return html`
      <ha-card ?data-off=${act.off} ?data-wide=${wide} data-tone=${act.tone} data-layout=${layout} data-surface=${config.surface} style=${cardStyle}>
        ${glows}

        <header>
          <h2 class="name">${t.name}</h2>
          <span class="end">
            <button type="button" class="icon-button" aria-haspopup="dialog" aria-expanded=${this._historyOpen ? "true" : "false"}
              @click=${this.toggleHistory} aria-label=${`${t.name} temperature history`} title="History">${icon("history")}</button>
            ${presets || fans ? html`
              <button type="button" class="icon-button" aria-haspopup="dialog" aria-expanded=${this._sheetOpen ? "true" : "false"}
                @click=${(event: Event) => this.flipPopover(".sheet", this._sheetOpen, event)} aria-label=${`${t.name} comfort and fan`} title="Comfort and fan">${icon("options")}</button>` : nothing}
            <span class="unit">°${t.unit}</span>
            ${power}
          </span>
        </header>

        ${body}

        ${stacked ? nothing : modeRow}

        ${presets || fans ? html`
          <div class="sheet" popover="auto" role="dialog" aria-label=${`${t.name} comfort and fan`}
            @toggle=${(event: ToggleEvent) => (this._sheetOpen = event.newState === "open")}>
            ${presets ? this.chips("Comfort", t.preset, t.presets, !t.available, settingName,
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
  description: "A thermostat in four layouts, with arrows, plus and minus or a dial, labelled modes, comfort presets, a fan timer and temperature history.",
  preview: true,
  documentationURL: DOCS,
});
