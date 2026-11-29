/** The durations a fan timer snaps to. */
export const FAN_TIMER_MINUTES = [10, 30, 60, 120, 240, 480, 720];

/** The fan slider's stops: off (`0`, the fan's resting mode), each duration, then the far end, where it runs until turned off (`null`). */
export const FAN_STOPS: (number | null)[] = [0, ...FAN_TIMER_MINUTES, null];
export const FAN_OFF = 0;
export const UNTIL_OFF = FAN_STOPS.length - 1;

/** Every stop is labelled under the slider. */
export const FAN_MARKS = FAN_STOPS.map((_, index) => index);

export const fanStopLabel = (index: number) => {
  const minutes = FAN_STOPS[index];
  return minutes === 0 ? "Off" : minutes === null || minutes === undefined ? "Until I turn it off" : fanDuration(minutes);
};

export const fanStopMark = (index: number) => {
  const minutes = FAN_STOPS[index];
  return minutes === 0 ? "Off" : minutes === null || minutes === undefined ? "∞" : fanDuration(minutes).replace(" min", "m").replace(" h", "h");
};

/** Fired before a fan timer starts or stops, so a timer started earlier ends without turning the fan back. Shared with Hearth, so the two end each other's timers. */
export const FAN_TIMER_EVENT = "hearth_fan_timer";

/** The key, in Home Assistant's per-user frontend data, under which scripted fan timers' end times are kept by entity, so a reload or another device of the same person still shows the countdown. */
export const FAN_TIMER_KEY = "hearth-thermostat-card-fan-timers";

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

/** The timed stop nearest a running timer's time left, so the slider opens where the timer is. */
export const nearestFanIndex = (minutes: number) =>
  1 + FAN_TIMER_MINUTES.reduce((best, value, index) => Math.abs(value - minutes) < Math.abs(FAN_TIMER_MINUTES[best] - minutes) ? index : best, 0);

/** Where the slider rests: off unless the fan is on, then the timer's stop, or the far end with no timer. */
export const fanStopFor = (fanMode: string | null, minutesLeft: number | null) =>
  fanMode !== "on" ? FAN_OFF : minutesLeft !== null ? nearestFanIndex(minutesLeft) : UNTIL_OFF;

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
