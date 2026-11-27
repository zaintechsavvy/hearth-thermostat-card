import { html, nothing, type ReactiveController, type ReactiveControllerHost } from "lit";

export interface StopSliderState {
  label: string;
  /** How many stops the track has; the thumb only ever rests on one. */
  count: number;
  index: number;
  disabled: boolean;
  valueText: (index: number) => string;
  /** The stops with a label printed under the track. */
  marks: number[];
  markText: (index: number) => string;
}

const share = (index: number, count: number) => count > 1 ? index / (count - 1) * 100 : 0;

/**
 * A slider that snaps to a fixed set of stops while it is dragged, with a 44px hit area round a slim track. It reports
 * every stop it passes and commits once it is let go, or straight away from the keys.
 */
export class StopSlider implements ReactiveController {
  private drag: { pointer: number; index: number } | null = null;

  constructor(
    private readonly host: ReactiveControllerHost,
    private readonly onInput: (index: number) => void,
    private readonly onCommit: (index: number) => void,
  ) {
    host.addController(this);
  }

  hostDisconnected() {
    this.drag = null;
  }

  private indexAt(event: PointerEvent, count: number) {
    const rail = (event.currentTarget as HTMLElement).querySelector(".rail")!.getBoundingClientRect();
    const at = rail.width ? (event.clientX - rail.left) / rail.width : 0;
    return Math.round(Math.min(1, Math.max(0, at)) * (count - 1));
  }

  private step(index: number) {
    if (!this.drag || this.drag.index === index) return;
    this.drag.index = index;
    navigator.vibrate?.(4);
    this.onInput(index);
  }

  private down(event: PointerEvent, state: StopSliderState) {
    if (state.disabled || this.drag || event.button > 0) return;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    this.drag = { pointer: event.pointerId, index: state.index };
    this.host.requestUpdate();
    this.step(this.indexAt(event, state.count));
  }

  private move(event: PointerEvent, state: StopSliderState) {
    if (this.drag?.pointer === event.pointerId) this.step(this.indexAt(event, state.count));
  }

  private up(event: PointerEvent) {
    if (this.drag?.pointer !== event.pointerId) return;
    const { index } = this.drag;
    this.drag = null;
    this.host.requestUpdate();
    this.onCommit(index);
  }

  private key(event: KeyboardEvent, state: StopSliderState) {
    if (state.disabled) return;
    const last = state.count - 1;
    const by: Record<string, number> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 3, PageDown: -3 };
    const next = event.key === "Home" ? 0 : event.key === "End" ? last : event.key in by ? Math.min(last, Math.max(0, state.index + by[event.key])) : null;
    if (next === null) return;
    event.preventDefault();
    if (next === state.index) return;
    this.onInput(next);
    this.onCommit(next);
  }

  render(state: StopSliderState) {
    const { count, index, disabled } = state;
    return html`
      <div class="stops" role="slider" tabindex=${disabled ? -1 : 0} aria-label=${state.label} aria-valuemin="0" aria-valuemax=${count - 1}
        aria-valuenow=${index} aria-valuetext=${state.valueText(index)} aria-disabled=${disabled ? "true" : nothing}
        ?data-dragging=${this.drag !== null} style="--at: ${share(index, count)}%"
        @pointerdown=${(event: PointerEvent) => this.down(event, state)}
        @pointermove=${(event: PointerEvent) => this.move(event, state)}
        @pointerup=${(event: PointerEvent) => this.up(event)}
        @pointercancel=${(event: PointerEvent) => this.up(event)}
        @keydown=${(event: KeyboardEvent) => this.key(event, state)}>
        <span class="rail" aria-hidden="true">
          <span class="filled"></span>
          ${Array.from({ length: count }, (_, stop) => stop === 0 || stop === count - 1 ? nothing
            : html`<span class="dot" style="left: ${share(stop, count)}%" ?data-filled=${stop < index}></span>`)}
          <span class="thumb"></span>
        </span>
      </div>
      <div class="stop-marks" aria-hidden="true">
        ${state.marks.map(stop => html`<span style="left: ${share(stop, count)}%" ?data-on=${stop === index}>${state.markText(stop)}</span>`)}
      </div>
    `;
  }
}
