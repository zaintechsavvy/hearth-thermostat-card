import { snap } from "./dial-math";
import type { Hass, HassEntity, ServiceCall } from "./types";

export type Tone = "warm" | "cool" | "neutral" | "off";

export interface Thermostat {
  entityId: string;
  name: string;
  available: boolean;
  unit: "C" | "F";
  current: number | null;
  humidity: number | null;
  /** One setpoint, or the low and high of a range thermostat in heat_cool. */
  targets: number[];
  min: number;
  max: number;
  step: number;
  mode: string;
  modes: string[];
  action: string | null;
  preset: string | null;
  presets: string[];
  fanMode: string | null;
  fanModes: string[];
}

const num = (value: unknown) => typeof value === "number" && Number.isFinite(value) ? value : null;
const str = (value: unknown) => typeof value === "string" ? value : null;
const strings = (value: unknown) => Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];

export function readThermostat(entity: HassEntity, hass: Pick<Hass, "config">, name?: string): Thermostat {
  const { attributes: a } = entity;
  const unit = hass.config.unit_system.temperature.includes("F") ? "F" : "C";
  const step = num(a.target_temp_step) ?? (unit === "F" ? 1 : 0.5);
  const temperature = num(a.temperature), low = num(a.target_temp_low), high = num(a.target_temp_high);
  return {
    entityId: entity.entity_id,
    name: name || str(a.friendly_name) || entity.entity_id,
    available: entity.state !== "unavailable" && entity.state !== "unknown",
    unit,
    current: num(a.current_temperature),
    humidity: num(a.current_humidity),
    targets: temperature !== null ? [temperature] : low !== null && high !== null ? [low, high] : [],
    min: num(a.min_temp) ?? (unit === "F" ? 45 : 7),
    max: num(a.max_temp) ?? (unit === "F" ? 95 : 35),
    step,
    mode: entity.state,
    modes: strings(a.hvac_modes),
    action: str(a.hvac_action),
    preset: str(a.preset_mode),
    presets: strings(a.preset_modes),
    fanMode: str(a.fan_mode),
    fanModes: strings(a.fan_modes),
  };
}

export const formatTemperature = (value: number) => Number.isInteger(value) ? String(value) : value.toFixed(1);

/** An integration's own name for a setting, such as `boost_mode`, as a person would write it. */
export const settingName = (value: string) => {
  const words = value.replaceAll("_", " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

/** The mode buttons, in Hearth's order; off is the power button's. */
export const MODE_ORDER = ["heat", "cool", "heat_cool", "auto", "dry", "fan_only"];

export function modeLabel(mode: string, modes: string[]) {
  switch (mode) {
    case "heat": return "Heat";
    case "cool": return "Cool";
    case "heat_cool": return modes.includes("auto") ? "Heat/Cool" : "Auto";
    case "auto": return "Auto";
    case "dry": return "Dry";
    case "fan_only": return "Fan";
    default: return settingName(mode);
  }
}

export interface Activity {
  heating: boolean;
  cooling: boolean;
  off: boolean;
  tone: Tone;
  /** The word for what it is doing: Heating, Holding, Off. */
  action: string;
}

/** What the thermostat is doing, from its own hvac_action when it reports one, or from the room against the setpoint when it does not. */
export function activity(t: Thermostat, targets: number[]): Activity {
  const off = t.mode === "off" || !t.available;
  const [low, high = low] = targets;
  const warmMode = t.mode === "heat" || t.mode === "heat_cool" || t.mode === "auto";
  const coolMode = t.mode === "cool" || t.mode === "heat_cool" || t.mode === "auto";
  const guess = t.action === null && t.current !== null && low !== undefined;
  const heating = !off && (t.action === "heating" || t.action === "preheating" || (guess && warmMode && low - t.current! > 0.3));
  const cooling = !off && (t.action === "cooling" || (guess && coolMode && t.current! - high > 0.3));
  const tone: Tone = off ? "off" : heating ? "warm" : cooling ? "cool" : t.mode === "heat" ? "warm" : t.mode === "cool" ? "cool" : "neutral";
  const action = !t.available ? "Unavailable" : t.mode === "off" ? "Off" : heating ? "Heating" : cooling ? "Cooling"
    : t.mode === "dry" ? "Drying" : t.mode === "fan_only" ? "Fan only" : "Holding";
  return { heating, cooling, off, tone, action };
}

export function temperatureCall(entityId: string, targets: number[]): ServiceCall {
  const data = targets.length === 2
    ? { entity_id: entityId, target_temp_low: targets[0], target_temp_high: targets[1] }
    : { entity_id: entityId, temperature: targets[0] };
  return { domain: "climate", service: "set_temperature", data };
}

export const modeCall = (entityId: string, mode: string): ServiceCall =>
  ({ domain: "climate", service: "set_hvac_mode", data: { entity_id: entityId, hvac_mode: mode } });

export const presetCall = (entityId: string, preset: string): ServiceCall =>
  ({ domain: "climate", service: "set_preset_mode", data: { entity_id: entityId, preset_mode: preset } });

export const fanModeCall = (entityId: string, mode: string): ServiceCall =>
  ({ domain: "climate", service: "set_fan_mode", data: { entity_id: entityId, fan_mode: mode } });

/** The mode power turns back on to: the last one it ran in, or its first. */
export const resumeMode = (modes: string[], last: string | null) =>
  last && last !== "off" && modes.includes(last) ? last : modes.find(mode => mode !== "off") ?? "heat";

export const powerCall = (t: Thermostat, last: string | null): ServiceCall =>
  modeCall(t.entityId, t.mode === "off" ? resumeMode(t.modes, last) : "off");

/** Every setpoint moved by whole steps, kept in range; a range keeps its spread, so it moves only while both ends fit. */
export function nudge(targets: number[], direction: number, t: Pick<Thermostat, "min" | "max" | "step">): number[] {
  const range = { min: t.min, max: t.max, step: t.step };
  const moved = targets.map(value => snap(value + direction * t.step, range));
  if (targets.length === 2 && Math.abs(moved[1] - moved[0] - (snap(targets[1], range) - snap(targets[0], range))) > 1e-6) return targets;
  return moved;
}

export const sameTargets = (a: number[], b: number[]) => a.length === b.length && a.every((value, index) => Math.abs(value - b[index]) < 1e-6);
