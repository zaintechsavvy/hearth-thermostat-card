import { describe, expect, it } from "vitest";
import {
  activity, fanModeCall, modeCall, modeLabel, nudge, powerCall, presetCall, readThermostat, resumeMode, temperatureCall,
} from "../src/climate";
import type { HassEntity } from "../src/types";

const celsius = { config: { unit_system: { temperature: "°C" } } };
const fahrenheit = { config: { unit_system: { temperature: "°F" } } };

const entity = (state: string, attributes: Record<string, unknown>): HassEntity => ({ entity_id: "climate.hall", state, attributes });

const hvac = entity("cool", {
  friendly_name: "Hvac", current_temperature: 22, temperature: 21, min_temp: 7, max_temp: 35, target_temp_step: 1,
  hvac_modes: ["off", "heat", "cool", "auto", "dry", "fan_only"], hvac_action: "cooling", current_humidity: 54,
  preset_modes: ["home", "eco"], preset_mode: "home", fan_modes: ["on_low", "on_high", "auto_low"], fan_mode: "on_high",
});

const ecobee = entity("heat_cool", { current_temperature: 23, temperature: null, target_temp_low: 21, target_temp_high: 24, hvac_modes: ["heat_cool", "cool", "heat"] });

describe("reading a climate entity", () => {
  it("takes its setpoint, range and modes from the attributes", () => {
    const t = readThermostat(hvac, celsius);
    expect(t).toMatchObject({ name: "Hvac", unit: "C", current: 22, humidity: 54, targets: [21], min: 7, max: 35, step: 1, mode: "cool", action: "cooling" });
    expect(t.presets).toEqual(["home", "eco"]);
  });

  it("keeps both ends of a range thermostat", () => {
    expect(readThermostat(ecobee, celsius).targets).toEqual([21, 24]);
  });

  it("falls back to the unit's usual range and step", () => {
    expect(readThermostat(entity("heat", { temperature: 70 }), fahrenheit)).toMatchObject({ unit: "F", min: 45, max: 95, step: 1 });
    expect(readThermostat(entity("heat", { temperature: 20 }), celsius)).toMatchObject({ min: 7, max: 35, step: 0.5 });
  });

  it("uses the configured name over the friendly name", () => {
    expect(readThermostat(hvac, celsius, "Upstairs").name).toBe("Upstairs");
  });

  it("is unavailable when Home Assistant says so", () => {
    expect(readThermostat(entity("unavailable", {}), celsius).available).toBe(false);
  });
});

describe("what the thermostat is doing", () => {
  it("follows hvac_action", () => {
    const t = readThermostat(hvac, celsius);
    expect(activity(t, t.targets)).toMatchObject({ cooling: true, heating: false, tone: "cool", action: "Cooling" });
  });

  it("guesses from the room against the setpoint when there is no hvac_action", () => {
    const t = readThermostat(entity("heat", { current_temperature: 18, temperature: 21 }), celsius);
    expect(activity(t, t.targets)).toMatchObject({ heating: true, tone: "warm", action: "Heating" });
    expect(activity(t, [18.2])).toMatchObject({ heating: false, tone: "warm", action: "Holding" });
  });

  it("reads a range thermostat inside its band as holding", () => {
    const t = readThermostat(ecobee, celsius);
    expect(activity(t, t.targets)).toMatchObject({ heating: false, cooling: false, tone: "neutral", action: "Holding" });
    expect(activity(t, [24, 25])).toMatchObject({ heating: true });
  });

  it("is off when off or unavailable", () => {
    expect(activity(readThermostat(entity("off", { temperature: 20 }), celsius), [20])).toMatchObject({ off: true, tone: "off", action: "Off" });
    expect(activity(readThermostat(entity("unavailable", {}), celsius), [])).toMatchObject({ off: true, action: "Unavailable" });
  });
});

describe("service calls", () => {
  it("sets one setpoint or a range", () => {
    expect(temperatureCall("climate.hall", [21.5])).toEqual({ domain: "climate", service: "set_temperature", data: { entity_id: "climate.hall", temperature: 21.5 } });
    expect(temperatureCall("climate.hall", [20, 24])).toEqual({
      domain: "climate", service: "set_temperature", data: { entity_id: "climate.hall", target_temp_low: 20, target_temp_high: 24 },
    });
  });

  it("sets modes, presets and the fan", () => {
    expect(modeCall("climate.hall", "heat_cool")).toEqual({ domain: "climate", service: "set_hvac_mode", data: { entity_id: "climate.hall", hvac_mode: "heat_cool" } });
    expect(presetCall("climate.hall", "eco")).toEqual({ domain: "climate", service: "set_preset_mode", data: { entity_id: "climate.hall", preset_mode: "eco" } });
    expect(fanModeCall("climate.hall", "on")).toEqual({ domain: "climate", service: "set_fan_mode", data: { entity_id: "climate.hall", fan_mode: "on" } });
  });

  it("turns off, and back on to the last mode it ran in", () => {
    const on = readThermostat(hvac, celsius);
    expect(powerCall(on, "cool").data).toEqual({ entity_id: "climate.hall", hvac_mode: "off" });
    const off = readThermostat(entity("off", { hvac_modes: ["off", "heat", "cool"] }), celsius);
    expect(powerCall(off, "cool").data.hvac_mode).toBe("cool");
    expect(powerCall(off, null).data.hvac_mode).toBe("heat");
    expect(resumeMode(["off", "cool"], "dry")).toBe("cool");
  });
});

describe("nudging the setpoint", () => {
  const range = { min: 10, max: 30, step: 0.5 };

  it("moves one step and stops at the ends", () => {
    expect(nudge([21], 1, range)).toEqual([21.5]);
    expect(nudge([30], 1, range)).toEqual([30]);
    expect(nudge([21.3], -1, range)).toEqual([21]);
  });

  it("moves a range as one, only while both ends fit", () => {
    expect(nudge([20, 24], 1, range)).toEqual([20.5, 24.5]);
    expect(nudge([26, 30], 1, range)).toEqual([26, 30]);
  });
});

describe("mode names", () => {
  it("calls heat_cool Auto unless there is also an auto mode", () => {
    expect(modeLabel("heat_cool", ["heat_cool", "heat"])).toBe("Auto");
    expect(modeLabel("heat_cool", ["heat_cool", "auto"])).toBe("Heat/Cool");
    expect(modeLabel("fan_only", [])).toBe("Fan");
  });
});
