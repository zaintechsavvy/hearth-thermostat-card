# Changelog

## 1.3.0

- The card's look follows Hearth's native thermostat tile more closely.
- A frosted surface, on by default: the theme's card colour, thinned, over a blurred dashboard. `surface: solid` keeps the opaque card, and a theme can set `ha-card-backdrop-filter` to change the blur.
- A heat or cool mode that is holding keeps a faint wash of its colour, so cool mode reads blue even between runs.
- The target's digits roll into place without overshooting, and a glow pulse picks up from where the last one left off instead of flashing from dark, so quick taps stay smooth.
- Mode pills are 34 px tall with 16 px icons, and the arrows are lighter chevrons, as in the app.

## 1.2.0

- One fan slider, from Off through 10 minutes to 12 hours, then Until I turn it off.
- Comfort presets, and history that falls back to the REST API and says what went wrong.
