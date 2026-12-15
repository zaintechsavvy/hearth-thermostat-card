import { describe, expect, it } from "vitest";
import { resolveConfig } from "../src/config";

describe("the card's configuration", () => {
  it("fills in the defaults", () => {
    expect(resolveConfig({ type: "custom:hearth-thermostat-card", entity: "climate.hvac" })).toEqual({
      type: "custom:hearth-thermostat-card", entity: "climate.hvac", layout: "arrows", surface: "frosted",
      show_modes: true, show_presets: true, show_fan: true, show_humidity: true,
    });
  });

  it("keeps what is set", () => {
    const config = resolveConfig({ type: "custom:hearth-thermostat-card", entity: "climate.hvac", name: "Hall", layout: "arrows", show_fan: false });
    expect(config).toMatchObject({ name: "Hall", layout: "arrows", show_fan: false, show_presets: true });
  });

  it("needs a climate entity", () => {
    expect(() => resolveConfig({ type: "x" })).toThrow("climate domain");
    expect(() => resolveConfig({ type: "x", entity: "" })).toThrow("climate domain");
    expect(() => resolveConfig({ type: "x", entity: "light.kitchen" })).toThrow("climate domain");
    expect(() => resolveConfig(null)).toThrow("Invalid configuration");
  });

  it("keeps a solid surface", () => {
    expect(resolveConfig({ type: "x", entity: "climate.hvac", surface: "solid" }).surface).toBe("solid");
  });

  it("rejects an unknown layout, surface and flags that are not true or false", () => {
    expect(() => resolveConfig({ type: "x", entity: "climate.hvac", layout: "ring" as never })).toThrow("layout must be one of: dial, arrows");
    expect(() => resolveConfig({ type: "x", entity: "climate.hvac", surface: "glass" as never })).toThrow("surface must be one of: frosted, solid");
    expect(() => resolveConfig({ type: "x", entity: "climate.hvac", show_modes: "yes" as never })).toThrow("show_modes must be true or false");
  });
});
