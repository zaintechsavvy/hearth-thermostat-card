import { describe, expect, it } from "vitest";
import { LAYOUTS, LAYOUT_SIZES, resolveConfig } from "../src/config";

describe("the card's configuration", () => {
  it("fills in the defaults", () => {
    expect(resolveConfig({ type: "custom:hearth-thermostat-card", entity: "climate.hvac" })).toEqual({
      type: "custom:hearth-thermostat-card", entity: "climate.hvac", layout: "wide", surface: "frosted",
      show_modes: true, show_presets: true, show_fan: true, show_humidity: true,
    });
  });

  it("keeps what is set", () => {
    const config = resolveConfig({ type: "custom:hearth-thermostat-card", entity: "climate.hvac", name: "Hall", layout: "compact", show_fan: false });
    expect(config).toMatchObject({ name: "Hall", layout: "compact", show_fan: false, show_presets: true });
  });

  it("needs a climate entity", () => {
    expect(() => resolveConfig({ type: "x" })).toThrow("climate domain");
    expect(() => resolveConfig({ type: "x", entity: "" })).toThrow("climate domain");
    expect(() => resolveConfig({ type: "x", entity: "light.kitchen" })).toThrow("climate domain");
    expect(() => resolveConfig(null)).toThrow("Invalid configuration");
  });

  it("keeps each layout", () => {
    for (const layout of LAYOUTS) expect(resolveConfig({ type: "x", entity: "climate.hvac", layout }).layout).toBe(layout);
  });

  it("draws the older layout names as the layouts they became", () => {
    expect(resolveConfig({ type: "x", entity: "climate.hvac", layout: "arrows" }).layout).toBe("wide");
    expect(resolveConfig({ type: "x", entity: "climate.hvac", layout: "dial" }).layout).toBe("large");
  });

  it("sizes each layout for a sections view no smaller than its minimum", () => {
    for (const layout of LAYOUTS) {
      const { grid, cardSize } = LAYOUT_SIZES[layout];
      expect(grid.columns).toBeGreaterThanOrEqual(grid.min_columns);
      expect(grid.rows).toBeGreaterThanOrEqual(grid.min_rows);
      expect(cardSize).toBeGreaterThan(0);
    }
    expect(LAYOUT_SIZES.wide.grid).toEqual({ columns: 12, rows: 4, min_columns: 6, min_rows: 3 });
    expect(LAYOUT_SIZES.large.grid).toEqual({ columns: 12, rows: 8, min_columns: 6, min_rows: 6 });
  });

  it("keeps a solid surface", () => {
    expect(resolveConfig({ type: "x", entity: "climate.hvac", surface: "solid" }).surface).toBe("solid");
  });

  it("rejects an unknown layout, surface and flags that are not true or false", () => {
    expect(() => resolveConfig({ type: "x", entity: "climate.hvac", layout: "ring" as never })).toThrow("layout must be one of: compact, wide, large, wide_large");
    expect(() => resolveConfig({ type: "x", entity: "climate.hvac", layout: "toString" as never })).toThrow("layout must be one of");
    expect(() => resolveConfig({ type: "x", entity: "climate.hvac", layout: 3 as never })).toThrow("layout must be one of");
    expect(() => resolveConfig({ type: "x", entity: "climate.hvac", surface: "glass" as never })).toThrow("surface must be one of: frosted, solid");
    expect(() => resolveConfig({ type: "x", entity: "climate.hvac", show_modes: "yes" as never })).toThrow("show_modes must be true or false");
  });
});
