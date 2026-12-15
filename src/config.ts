export type CardLayout = "dial" | "arrows";
export type CardSurface = "frosted" | "solid";

export interface CardConfig {
  type: string;
  entity: string;
  name?: string;
  layout?: CardLayout;
  surface?: CardSurface;
  show_modes?: boolean;
  show_presets?: boolean;
  show_fan?: boolean;
  show_humidity?: boolean;
}

export interface ResolvedConfig extends CardConfig {
  layout: CardLayout;
  surface: CardSurface;
  show_modes: boolean;
  show_presets: boolean;
  show_fan: boolean;
  show_humidity: boolean;
}

const LAYOUTS: CardLayout[] = ["dial", "arrows"];
const SURFACES: CardSurface[] = ["frosted", "solid"];
const FLAGS = ["show_modes", "show_presets", "show_fan", "show_humidity"] as const;

/** Checks a card's YAML and fills in its defaults; throws a message Home Assistant shows in place of the card. */
export function resolveConfig(config: Partial<CardConfig> | null | undefined): ResolvedConfig {
  if (!config || typeof config !== "object") throw new Error("Invalid configuration");
  if (typeof config.entity !== "string" || !/^climate\.[a-z0-9_]+$/.test(config.entity)) {
    throw new Error("Specify an entity from within the climate domain");
  }
  if (config.name !== undefined && typeof config.name !== "string") throw new Error("name must be text");
  if (config.layout !== undefined && !LAYOUTS.includes(config.layout)) throw new Error(`layout must be one of: ${LAYOUTS.join(", ")}`);
  if (config.surface !== undefined && !SURFACES.includes(config.surface)) throw new Error(`surface must be one of: ${SURFACES.join(", ")}`);
  for (const flag of FLAGS) {
    if (config[flag] !== undefined && typeof config[flag] !== "boolean") throw new Error(`${flag} must be true or false`);
  }
  return {
    ...config,
    type: config.type ?? "custom:hearth-thermostat-card",
    entity: config.entity,
    layout: config.layout ?? "arrows",
    surface: config.surface ?? "frosted",
    show_modes: config.show_modes ?? true,
    show_presets: config.show_presets ?? true,
    show_fan: config.show_fan ?? true,
    show_humidity: config.show_humidity ?? true,
  };
}
