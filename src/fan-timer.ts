/** The durations a fan timer snaps to: every ten minutes up to an hour, then the longer runs a thermostat allows. */
export const FAN_TIMER_MINUTES = [10, 20, 30, 40, 50, 60, 120, 240, 480, 720];

/** The fan slider's stops: each duration, then the far end, where the fan runs until it is turned off. */
export const FAN_STOPS: (number | null)[] = [...FAN_TIMER_MINUTES, null];
export const UNTIL_OFF = FAN_STOPS.length - 1;

/** The stops labelled under the slider: 10m, 1h, 4h, 12h and the open end. */
export const FAN_MARKS = [0, 5, 7, 9, UNTIL_OFF];

export const fanStopLabel = (index: number) => {
  const minutes = FAN_STOPS[index];
  return minutes === null || minutes === undefined ? "Until I turn it off" : fanDuration(minutes);
};

export const fanStopMark = (index: number) => {
  const minutes = FAN_STOPS[index];
  return minutes === null || minutes === undefined ? "∞" : fanDuration(minutes).replace(" min", "m").replace(" h", "h");
};

/** Fired before a fan timer starts or stops, so a timer started earlier ends without turning the fan back. Shared with Hearth, so the two end each other's timers. */
export const FAN_TIMER_EVENT = "hearth_fan_timer";

/** A state posted to Home Assistant that records when a scripted timer ends; it lasts until Home Assistant restarts, as the timer does. */
export const fanTimerMarker = (entityId: string) => `sensor.hearth_fan_timer_${entityId.split(".")[1]}`;

/** The sensor Google Nest reports its own fan timer's end on. */
export const nestFanTimeout = (entityId: string) => `sensor.${entityId.split(".")[1]}_fan_timer_timeout`;

export function fanDuration(minutes: number) {
  const hours = Math.floor(minutes / 60), rest = Math.round(minutes % 60);
  if (!hours) return `${rest} min`;
  return rest ? `${hours} h ${rest} min` : `${hours} h`;
}

/** Minutes left on a timer ending at `until`, to the nearest, and at least 1 while it runs; null once it has ended. */
export function fanMinutesLeft(until: string | null | undefined, now = Date.now()) {
  const left = until ? Date.parse(until) - now : Number.NaN;
  return left > 0 ? Math.max(1, Math.round(left / 60_000)) : null;
}

/** The mode a timed fan goes back to. */
export const fanRest = (modes: string[]) => modes.find(mode => mode === "auto") ?? modes.find(mode => mode === "off") ?? null;

/** Whether a fan can be timed: it needs an on mode, and a mode to go back to. */
export const fanTimeable = (modes: string[]) => modes.includes("on") && fanRest(modes) !== null;

/** The nearest snap point to a running timer's time left, so the slider opens where the timer is. */
export const nearestFanIndex = (minutes: number) =>
  FAN_TIMER_MINUTES.reduce((best, value, index) => Math.abs(value - minutes) < Math.abs(FAN_TIMER_MINUTES[best] - minutes) ? index : best, 0);

/**
 * The script Home Assistant runs for a timed fan: wait for the time, then put the fan back as it was, unless the fan
 * changed or another timer started meanwhile.
 */
export function fanTimerScript(entityId: string, minutes: number, restore: string) {
  const target = { entity_id: entityId };
  return [
    {
      wait_for_trigger: [
        { trigger: "event", event_type: FAN_TIMER_EVENT, event_data: target },
        { trigger: "state", entity_id: entityId, attribute: "fan_mode", from: "on" },
      ],
      timeout: { minutes },
      continue_on_timeout: true,
    },
    { condition: "template", value_template: "{{ wait.trigger is none }}" },
    { action: "climate.set_fan_mode", target, data: { fan_mode: restore } },
  ];
}
