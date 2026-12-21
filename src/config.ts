export type CardLayout = "compact" | "wide" | "large" | "wide_large";
/** Older names still accepted in YAML: `arrows` draws `wide` and `dial` draws `large`. */
type LegacyLayout = "arrows" | "dial";
export type CardSurface = "frosted" | "solid";

export interface CardConfig {
  type: string;
  entity: string;
  name?: string;
  layout?: CardLayout | LegacyLayout;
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

export interface GridOptions { columns: number; rows: number; min_columns: number; min_rows: number }

export const LAYOUTS: CardLayout[] = ["compact", "wide", "large", "wide_large"];
const LEGACY = new Map<string, CardLayout>([["arrows", "wide"], ["dial", "large"]]);

/** Each layout's size in a sections view, and its height in masonry rows of 50 px. */
export const LAYOUT_SIZES: Record<CardLayout, { grid: GridOptions; cardSize: number }> = {
  compact: { grid: { columns: 6, rows: 3, min_columns: 4, min_rows: 3 }, cardSize: 3 },
  wide: { grid: { columns: 12, rows: 4, min_columns: 6, min_rows: 3 }, cardSize: 4 },
  large: { grid: { columns: 12, rows: 8, min_columns: 6, min_rows: 6 }, cardSize: 8 },
  wide_large: { grid: { columns: 12, rows: 5, min_columns: 9, min_rows: 5 }, cardSize: 5 },
};

/** The layout a configured name draws, or undefined for a name the card doesn't know. */
export const layoutName = (layout: unknown): CardLayout | undefined =>
  typeof layout === "string" ? LEGACY.get(layout) ?? LAYOUTS.find(name => name === layout) : undefined;

const SURFACES: CardSurface[] = ["frosted", "solid"];
const FLAGS = ["show_modes", "show_presets", "show_fan", "show_humidity"] as const;

/** Checks a card's YAML and fills in its defaults; throws a message Home Assistant shows in place of the card. */
export function resolveConfig(config: Partial<CardConfig> | null | undefined): ResolvedConfig {
  if (!config || typeof config !== "object") throw new Error("Invalid configuration");
  if (typeof config.entity !== "string" || !/^climate\.[a-z0-9_]+$/.test(config.entity)) {
    throw new Error("Specify an entity from within the climate domain");
  }
  if (config.name !== undefined && typeof config.name !== "string") throw new Error("name must be text");
  const layout = layoutName(config.layout);
  if (config.layout !== undefined && !layout) throw new Error(`layout must be one of: ${LAYOUTS.join(", ")}`);
  if (config.surface !== undefined && !SURFACES.includes(config.surface)) throw new Error(`surface must be one of: ${SURFACES.join(", ")}`);
  for (const flag of FLAGS) {
    if (config[flag] !== undefined && typeof config[flag] !== "boolean") throw new Error(`${flag} must be true or false`);
  }
  return {
    ...config,
    type: config.type ?? "custom:hearth-thermostat-card",
    entity: config.entity,
    layout: layout ?? "wide",
    surface: config.surface ?? "frosted",
    show_modes: config.show_modes ?? true,
    show_presets: config.show_presets ?? true,
    show_fan: config.show_fan ?? true,
    show_humidity: config.show_humidity ?? true,
  };
}
