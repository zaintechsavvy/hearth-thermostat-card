import { describe, expect, it } from "vitest";
import {
  FAN_MARKS, FAN_OFF, FAN_STOPS, UNTIL_OFF, fanStopFor, fanDuration, fanMinutesLeft, fanRest, fanStopLabel, fanStopMark, fanTimeable, fanTimerScript,
  nearestFanIndex, nestFanTimeout,
} from "../src/fan-timer";

describe("the fan timer", () => {
  it("names durations as a person would", () => {
    expect(fanDuration(30)).toBe("30 min");
    expect(fanDuration(60)).toBe("1 h");
    expect(fanDuration(90)).toBe("1 h 30 min");
  });

  it("counts the minutes left, at least one while it runs", () => {
    const now = Date.parse("2026-01-01T10:00:00Z");
    expect(fanMinutesLeft("2026-01-01T10:30:00Z", now)).toBe(30);
    expect(fanMinutesLeft("2026-01-01T10:00:10Z", now)).toBe(1);
    expect(fanMinutesLeft("2026-01-01T09:59:00Z", now)).toBeNull();
    expect(fanMinutesLeft(null, now)).toBeNull();
  });

  it("times only a fan with an on mode and one to go back to", () => {
    expect(fanTimeable(["on", "auto"])).toBe(true);
    expect(fanRest(["off", "on"])).toBe("off");
    expect(fanTimeable(["on_low", "on_high", "auto_low"])).toBe(false);
  });

  it("stops at off, then ten minutes to twelve hours, then until it is turned off", () => {
    expect(FAN_STOPS).toEqual([0, 10, 30, 60, 120, 240, 480, 720, null]);
    expect(fanStopLabel(0)).toBe("Off");
    expect(fanStopLabel(2)).toBe("30 min");
    expect(fanStopLabel(UNTIL_OFF)).toBe("Until I turn it off");
    expect(FAN_MARKS.map(fanStopMark)).toEqual(["Off", "10m", "30m", "1h", "2h", "4h", "8h", "12h", "∞"]);
  });

  it("opens the slider at the timed stop nearest the time left", () => {
    expect(nearestFanIndex(28)).toBe(2);
    expect(nearestFanIndex(200)).toBe(5);
    expect(nearestFanIndex(1)).toBe(1);
  });

  it("rests at off while idle, at the timer while timed, and at the far end with no timer", () => {
    expect(fanStopFor("auto", null)).toBe(FAN_OFF);
    expect(fanStopFor("low", null)).toBe(FAN_OFF);
    expect(fanStopFor("on", 55)).toBe(3);
    expect(fanStopFor("on", null)).toBe(UNTIL_OFF);
  });

  it("reads Nest's own fan timer sensor", () => {
    expect(nestFanTimeout("climate.hall")).toBe("sensor.hall_fan_timer_timeout");
  });

  it("waits, then puts the fan back unless something else changed it", () => {
    const [wait, condition, restore] = fanTimerScript("climate.hall", 30, "auto");
    expect(wait).toMatchObject({ timeout: { minutes: 30 }, continue_on_timeout: true });
    expect(wait.wait_for_trigger).toEqual([
      { trigger: "event", event_type: "hearth_fan_timer", event_data: { entity_id: "climate.hall" } },
      { trigger: "state", entity_id: "climate.hall", attribute: "fan_mode", from: "on" },
    ]);
    expect(condition).toEqual({ condition: "template", value_template: "{{ wait.trigger is none }}" });
    expect(restore).toEqual({ action: "climate.set_fan_mode", target: { entity_id: "climate.hall" }, data: { fan_mode: "auto" } });
  });
});
