# Hearth Thermostat Card

A thermostat card for Home Assistant, from [Hearth](https://github.com/zaintechsavvy/hearth). It shows the target big enough to read across the room, sets it with arrows, plus and minus or a dial in one of four layouts, and keeps labelled modes, comfort presets, the fan and the temperature history one tap away.

<img src="https://raw.githubusercontent.com/zaintechsavvy/hearth-thermostat-card/main/images/glow.gif" width="528" alt="Raising the target brings a warm glow down from the top of the card; lowering it brings a cool glow up from the bottom">

<img src="https://raw.githubusercontent.com/zaintechsavvy/hearth-thermostat-card/main/images/arrows.png" width="720" alt="The arrows layout in the light and dark themes">

<img src="https://raw.githubusercontent.com/zaintechsavvy/hearth-thermostat-card/main/images/dial.png" width="600" alt="The dial layout in the light and dark themes">

## Features

- **Four layouts.** Compact, wide, large and wide large, from Hearth's thermostat tiles. The dial covers the thermostat's whole range; drag its handle, tap the arc, use the chevrons or the arrow keys.
- **A glow that answers.** Raising the target sends a warm light down from the top of the card and lowering it a cool light up from the bottom. While it heats or cools the light stays, and a heat or cool mode that is holding keeps a faint wash of its colour.
- **Instant feedback.** Modes, comfort presets and the fan change on screen at once. A spinner appears only if the thermostat takes more than a moment, and a failure puts things back and says why.
- **Comfort presets.** Your thermostat's own presets, such as Home, Away, Eco and Sleep, as chips in the panel from the header.
- **Fan timer.** One slider: Off, then 10 minutes up to 12 hours, then **Until I turn it off**.
- **Temperature history.** The chart icon shows the room temperature and the target over the last day or week, with the low, average and high.
- **Range thermostats.** In `heat_cool` the dial gets a handle for each end.
- **Fits in.** A frosted surface made from your theme's card colour, in light and dark, so a dashboard wallpaper shows through blurred. It sizes itself for masonry and sections views, honours reduced motion, and has a visual editor.

<img src="https://raw.githubusercontent.com/zaintechsavvy/hearth-thermostat-card/main/images/fan.png" width="560" alt="Comfort presets, and the fan slider at one hour and at Until I turn it off">

<img src="https://raw.githubusercontent.com/zaintechsavvy/hearth-thermostat-card/main/images/history.png" width="560" alt="The temperature over the last day, with the target as a dashed line">

## Install

### HACS

1. In HACS, search for **Hearth Thermostat Card**.
2. Download it, and reload the browser when HACS asks.

If it doesn't show up in the search, add it as a custom repository: in HACS, open the menu (⋮), choose **Custom repositories**, and add `https://github.com/zaintechsavvy/hearth-thermostat-card` with the type **Dashboard**. Then search again.

### Manually

1. Download `hearth-thermostat-card.js` from the [latest release](https://github.com/zaintechsavvy/hearth-thermostat-card/releases/latest) into `config/www/`.
2. Go to **Settings → Dashboards → ⋮ → Resources** and add `/local/hearth-thermostat-card.js` as a **JavaScript module**.
3. Reload the browser.

## Configuration

Add the card from the dashboard editor by searching for **Hearth Thermostat**, or in YAML:

```yaml
type: custom:hearth-thermostat-card
entity: climate.living_room
```

| Option | Default | Description |
| --- | --- | --- |
| `entity` | required | A `climate` entity. |
| `name` | the entity's name | The name in the header. |
| `layout` | `wide` | `compact`, `wide`, `large` or `wide_large`; see [Layouts](#layouts). |
| `surface` | `frosted` | `frosted` thins your theme's card colour and blurs what is behind it; `solid` draws the card colour as it is. |
| `show_modes` | `true` | The row of mode buttons. |
| `show_presets` | `true` | Comfort presets in the panel from the header. |
| `show_fan` | `true` | Fan modes and the fan timer in the panel. |
| `show_humidity` | `true` | Indoor humidity beside the temperature. |

A dial without comfort presets or the fan:

```yaml
type: custom:hearth-thermostat-card
entity: climate.hallway
name: Hall
layout: large
show_presets: false
show_fan: false
```

A theme can set `ha-card-backdrop-filter` to change the frosted blur, for example `blur(40px) saturate(180%)`, or `none`.

## Layouts

| Layout | What it shows | Sections size |
| --- | --- | --- |
| `compact` | The target large in the top left and power in the top right, the name and what it is doing under them, and minus and plus along the bottom. | 6 × 3 |
| `wide` | The target with arrows stacked to its right and the modes below. The default, and the look of 1.3 and earlier. | 12 × 4 |
| `large` | The dial over the modes. Given a wide cell, the room's reading moves beside the dial. | 12 × 8 |
| `wide_large` | The dial as large as the height allows, with the modes stacked beside it. | 12 × 5 |

The size is columns by rows, the default when the card is added to a sections view; it can be resized from there.

`compact` has no header, so it leaves out the temperature history, comfort presets, the fan and its timer, the mode buttons, humidity and the unit. Use another layout for those. The glow, the mode tones, the frosted surface and power work in every layout.

`layout: arrows` and `layout: dial` still work: they draw `wide` and `large`.

## The fan timer

The fan section is one slider. **Off** puts the fan back to its resting mode (`auto`, or `off` if it has no auto). The stops from **10 min** to **12 h** run it for that long and show when it turns off. **Until I turn it off** turns it on with no timer. The slider opens where the fan is, and a change is sent when you let go. A fan with more modes, such as `low` or `high`, also shows them as chips under the slider.

Google Nest times its own fan, so the card calls `nest.set_fan_timer`. For other thermostats Home Assistant runs a short script that waits, then puts the fan back. It keeps running after you close the page but not through a restart of Home Assistant, and it needs an **administrator** account. The countdown is kept in your Home Assistant user's frontend data, so it survives a reload; the card never creates entities.

## Develop

```sh
npm ci
npm test        # unit tests
npm run build   # type-checks and writes dist/hearth-thermostat-card.js
```

The built file is committed because HACS installs from `dist/`, and CI checks that it matches the source.

## Credits

A port of the thermostat tile from [Hearth](https://github.com/zaintechsavvy/hearth) (MIT), built with [Lit](https://lit.dev). Icons are from [Lucide](https://lucide.dev) (ISC).

## License

MIT
