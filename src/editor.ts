import { LitElement, html, nothing } from "lit";
import { layoutName, type CardConfig } from "./config";
import type { Hass } from "./types";

const SCHEMA = [
  { name: "entity", required: true, selector: { entity: { filter: { domain: "climate" } } } },
  { name: "name", selector: { text: {} } },
  {
    name: "layout",
    selector: {
      select: {
        mode: "dropdown",
        options: [
          { value: "compact", label: "Compact: plus and minus" },
          { value: "wide", label: "Wide: arrows beside the target" },
          { value: "large", label: "Large: dial over the modes" },
          { value: "wide_large", label: "Wide large: dial beside the modes" },
        ],
      },
    },
  },
  {
    name: "surface",
    selector: { select: { mode: "dropdown", options: [{ value: "frosted", label: "Frosted" }, { value: "solid", label: "Solid" }] } },
  },
  {
    type: "grid",
    name: "",
    schema: [
      { name: "show_modes", selector: { boolean: {} } },
      { name: "show_presets", selector: { boolean: {} } },
      { name: "show_fan", selector: { boolean: {} } },
      { name: "show_humidity", selector: { boolean: {} } },
    ],
  },
];

const LABELS: Record<string, string> = {
  entity: "Thermostat",
  name: "Name",
  layout: "Layout",
  surface: "Surface",
  show_modes: "Show modes",
  show_presets: "Show comfort presets",
  show_fan: "Show fan",
  show_humidity: "Show humidity",
};

const DEFAULTS = { layout: "wide", surface: "frosted", show_modes: true, show_presets: true, show_fan: true, show_humidity: true };

/** The card's visual editor: Home Assistant's own form, so its entity picker and toggles look like every other card's. */
export class HearthThermostatCardEditor extends LitElement {
  static properties = { hass: { attribute: false }, _config: { state: true } };

  declare hass?: Hass;
  declare private _config?: CardConfig;

  setConfig(config: CardConfig) {
    this._config = config;
  }

  protected render() {
    if (!this.hass || !this._config) return nothing;
    return html`<ha-form .hass=${this.hass} .data=${{ ...DEFAULTS, ...this._config, layout: layoutName(this._config.layout) ?? this._config.layout ?? DEFAULTS.layout }} .schema=${SCHEMA}
      .computeLabel=${(item: { name: string }) => LABELS[item.name] ?? item.name}
      @value-changed=${this.changed}></ha-form>`;
  }

  private changed(event: CustomEvent<{ value: Record<string, unknown> }>) {
    event.stopPropagation();
    const value = event.detail.value;
    const config = Object.fromEntries(Object.entries({ ...this._config, ...value })
      .filter(([key, item]) => item !== "" && item !== undefined && DEFAULTS[key as keyof typeof DEFAULTS] !== item)) as unknown as CardConfig;
    this._config = config;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
}

customElements.define("hearth-thermostat-card-editor", HearthThermostatCardEditor);
