import { html, nothing, svg, type ReactiveController, type ReactiveControllerHost, type TemplateResult } from "lit";
import { DIAL_START, DIAL_SWEEP, angleToValue, arcPath, pointAngle, polar, snap, tickValues, valueToAngle, type DialRange } from "./dial-math";
import { icon } from "./icons";
import type { Tone } from "./climate";

/** The dial's drawing box: the arc's centre and radius, and how far in its ticks sit. */
const SIZE = 240, C = SIZE / 2, R = 104, TICK_IN = R - 24, TICK_OUT = R - 16;
/** A press this close to the centre, as a share of the radius, is on the reading, not the arc. */
const DEAD_CENTRE = 0.42;
const STIFFNESS = 520, DAMPING = 42;

export interface DialState {
  name: string;
  unit: string;
  /** One setpoint, or a range's low and high. */
  values: number[];
  current: number | null;
  range: DialRange;
  tone: Tone;
  /** Heating or cooling now: the ticks between the room and the setpoint light up as the way still to go. */
  active: boolean;
  disabled: boolean;
  format: (value: number) => string;
}

interface Drag { pointer: number; index: number; values: number[] }

/**
 * A thermostat's setpoint on a 270 degree arc, cooler to the left and warmer to the right, dragged by its handle or set
 * with the keys or the buttons. A range thermostat gets a handle for each end.
 */
export class DialController implements ReactiveController {
  private drag: Drag | null = null;
  private shown: number[] = [];
  private velocity: number[] = [];
  private goal: number[] = [];
  private frame = 0;
  private last = 0;
  private readonly motion = window.matchMedia("(prefers-reduced-motion: reduce)");

  constructor(
    private readonly host: ReactiveControllerHost,
    /** Every new set of values while they are chosen; `settled` once a drag is released or a key sets them. */
    private readonly onChange: (values: number[], settled: boolean) => void,
    private readonly onNudge: (direction: 1 | -1) => void,
  ) {
    host.addController(this);
  }

  hostDisconnected() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  private aim(goal: number[]) {
    const changed = goal.length !== this.goal.length || goal.some((angle, index) => angle !== this.goal[index]);
    this.goal = goal;
    if (!changed) return;
    if (this.drag || this.motion.matches || this.shown.length !== goal.length) {
      this.shown = [...goal];
      this.velocity = goal.map(() => 0);
      return;
    }
    if (!this.frame) {
      this.last = performance.now();
      this.frame = requestAnimationFrame(this.tick);
    }
  }

  private readonly tick = (now: number) => {
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    let moving = false;
    for (let step = 0; step < 4; step++) {
      const h = dt / 4;
      this.shown = this.shown.map((angle, index) => {
        const force = -STIFFNESS * (angle - this.goal[index]) - DAMPING * this.velocity[index];
        this.velocity[index] += force * h;
        return angle + this.velocity[index] * h;
      });
    }
    this.shown = this.shown.map((angle, index) => {
      if (Math.abs(angle - this.goal[index]) > 0.05 || Math.abs(this.velocity[index]) > 0.5) {
        moving = true;
        return angle;
      }
      this.velocity[index] = 0;
      return this.goal[index];
    });
    this.host.requestUpdate();
    this.frame = moving ? requestAnimationFrame(this.tick) : 0;
  };

  private constrain(values: number[], index: number, value: number) {
    const next = [...values];
    next[index] = values.length === 2 ? (index === 0 ? Math.min(value, values[1]) : Math.max(value, values[0])) : value;
    return next;
  }

  private at(event: PointerEvent) {
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const dx = event.clientX - box.left - box.width / 2, dy = event.clientY - box.top - box.height / 2;
    return { angle: pointAngle(dx, dy), distance: Math.hypot(dx, dy), radius: box.width / 2 };
  }

  private down(event: PointerEvent, state: DialState) {
    if (state.disabled || this.drag || !state.values.length || (event.target as Element).closest("button")) return;
    const { angle, distance, radius } = this.at(event);
    if (distance < radius * DEAD_CENTRE) return;
    const index = state.values.length === 2
      ? Math.abs(angle - valueToAngle(state.values[0], state.range)) <= Math.abs(angle - valueToAngle(state.values[1], state.range)) ? 0 : 1
      : 0;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    const values = this.constrain(state.values, index, angleToValue(angle, state.range, state.values[index]));
    this.drag = { pointer: event.pointerId, index, values };
    this.host.requestUpdate();
    this.onChange(values, false);
  }

  private move(event: PointerEvent, state: DialState) {
    const drag = this.drag;
    if (drag?.pointer !== event.pointerId) return;
    const value = angleToValue(this.at(event).angle, state.range, drag.values[drag.index]);
    const values = this.constrain(drag.values, drag.index, value);
    if (values[drag.index] === drag.values[drag.index]) return;
    drag.values = values;
    this.onChange(values, false);
  }

  private up(event: PointerEvent) {
    if (this.drag?.pointer !== event.pointerId) return;
    const { values } = this.drag;
    this.drag = null;
    this.host.requestUpdate();
    this.onChange(values, true);
  }

  private key(event: KeyboardEvent, state: DialState, index: number) {
    if (state.disabled) return;
    const { min, max, step } = state.range;
    const by: Record<string, number> = { ArrowUp: step, ArrowRight: step, ArrowDown: -step, ArrowLeft: -step, PageUp: step * 5, PageDown: -step * 5 };
    const value = state.values[index];
    const next = event.key === "Home" ? min : event.key === "End" ? max : event.key in by ? snap(value + by[event.key], state.range) : null;
    if (next === null) return;
    event.preventDefault();
    this.onChange(this.constrain(state.values, index, next), true);
  }

  render(state: DialState, centre: TemplateResult) {
    const { values, range, tone, current, disabled, format } = state;
    this.aim(values.map(value => valueToAngle(value, range)));
    const angles = this.shown;
    const towards = tone === "cool" ? values[values.length - 1] : values[0];
    const lit = current === null || !state.active || towards === undefined ? null : [Math.min(current, towards), Math.max(current, towards)];
    const marker = current === null || current < range.min || current > range.max ? null : polar(C, C, R, valueToAngle(current, range));
    const [from, to] = angles.length === 2 ? angles : [DIAL_START, angles[0]];
    const ends = values.length === 2 ? ["low", "high"] : [null];
    const label = (index: number) => values.length === 2 ? `${state.name} ${index ? "cool to" : "heat to"}` : `${state.name} target temperature`;

    return html`
      <div class="dial" data-tone=${tone} ?data-range=${values.length === 2} ?data-dragging=${this.drag !== null} ?data-disabled=${disabled}
        @pointerdown=${(event: PointerEvent) => this.down(event, state)}
        @pointermove=${(event: PointerEvent) => this.move(event, state)}
        @pointerup=${(event: PointerEvent) => this.up(event)}
        @pointercancel=${(event: PointerEvent) => this.up(event)}>
        <svg class="face" viewBox="0 0 ${SIZE} ${SIZE}">
          <g class="ticks" aria-hidden="true">
            ${tickValues(range).map(tick => {
              const at = valueToAngle(tick, range), inner = polar(C, C, TICK_IN, at), outer = polar(C, C, TICK_OUT, at);
              return svg`<line x1=${inner.x} y1=${inner.y} x2=${outer.x} y2=${outer.y} ?data-lit=${lit !== null && tick >= lit[0] && tick <= lit[1]} />`;
            })}
          </g>
          <path class="track" aria-hidden="true" d=${arcPath(C, C, R, DIAL_START, DIAL_START + DIAL_SWEEP)} />
          ${tone !== "off" && angles.length ? svg`<path class="fill" aria-hidden="true" d=${arcPath(C, C, R, from, Math.max(from + 0.01, to))} />` : nothing}
          ${marker ? svg`<circle class="current" aria-hidden="true" cx=${marker.x} cy=${marker.y} r="4" />` : nothing}
          ${angles.map((angle, index) => {
            const point = polar(C, C, R, angle);
            return svg`<circle class="handle" data-end=${ends[index] ?? nothing} cx=${point.x} cy=${point.y} r="15"
              role="slider" tabindex=${disabled ? -1 : 0} aria-label=${label(index)}
              aria-valuemin=${range.min} aria-valuemax=${range.max} aria-valuenow=${values[index]}
              aria-valuetext=${`${format(values[index])}°${state.unit}`} aria-disabled=${disabled ? "true" : nothing}
              @keydown=${(event: KeyboardEvent) => this.key(event, state, index)} />`;
          })}
        </svg>
        <div class="centre">${centre}</div>
        <div class="buttons">
          <button type="button" tabindex="-1" class="round" ?disabled=${disabled || !values.length || values[0] <= range.min}
            @click=${() => this.onNudge(-1)} aria-label="Lower temperature">${icon("minus", 18)}</button>
          <button type="button" tabindex="-1" class="round" ?disabled=${disabled || !values.length || values[values.length - 1] >= range.max}
            @click=${() => this.onNudge(1)} aria-label="Raise temperature">${icon("plus", 18)}</button>
        </div>
      </div>
    `;
  }
}
