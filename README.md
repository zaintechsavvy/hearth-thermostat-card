# Hearth Thermostat Card

A thermostat card for Home Assistant, from [Hearth](https://github.com/zaintechsavvy/hearth). It shows the target big enough to read across the room, sets it with arrows or a dial, and keeps modes, presets, the fan and the temperature history one tap away.

<img src="https://raw.githubusercontent.com/zaintechsavvy/hearth-thermostat-card/main/images/arrows.png" width="420" alt="The arrows layout in the light and dark themes">

<img src="https://raw.githubusercontent.com/zaintechsavvy/hearth-thermostat-card/main/images/dial.png" width="420" alt="The dial layout in the light and dark themes">

## Features

- **Arrows or a dial.** Arrows by default. The dial covers the thermostat's whole range; drag its handle, tap the arc, use the chevrons or the arrow keys.
- **Instant feedback.** Modes, presets and the fan change on screen at once. A spinner appears only if the thermostat takes more than a moment, and a failure puts things back and says why.
- **Fan timer.** Turn the fan on, then slide to run it for 10 minutes up to 12 hours, or leave it at the end to run until you turn it off.
- **Temperature history.** The chart icon shows the room temperature and the target over the last day or week, with the low, average and high.
- **Range thermostats.** In `heat_cool` the dial gets a handle for each end.
- **Fits in.** Follows your theme in light and dark, and sizes itself for masonry and sections views. It has a visual editor.

<img src="https://raw.githubusercontent.com/zaintechsavvy/hearth-thermostat-card/main/images/fan.png" width="420" alt="The fan running for an hour, and running until it is turned off">

<img src="https://raw.githubusercontent.com/zaintechsavvy/hearth-thermostat-card/main/images/history.png" width="420" alt="The temperature over the last day, with the target as a dashed line">

## Install

### HACS

1. In HACS, open the menu (⋮) and choose **Custom repositories**.
2. Add `https://github.com/zaintechsavvy/hearth-thermostat-card` with the type **Dashboard**.
3. Find **Hearth Thermostat Card**, download it, and reload the browser when HACS asks.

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
| `layout` | `arrows` | `arrows`, or `dial` for a dial you drag. |
| `show_modes` | `true` | The row of mode buttons. |
| `show_presets` | `true` | Presets in the panel from the header. |
| `show_fan` | `true` | Fan modes and the fan timer in the panel. |
| `show_humidity` | `true` | Indoor humidity beside the temperature. |

A dial without presets or the fan:

```yaml
type: custom:hearth-thermostat-card
entity: climate.hallway
name: Hall
layout: dial
show_presets: false
show_fan: false
```

In a sections view the arrows card is 12 columns by 4 rows, and the dial 12 by 8.

## The fan timer

The fan section shows **Auto** (or **Off**) and **On**. On starts the fan with no timer; move the slider to choose when it turns itself off. Choosing Auto stops it.

Google Nest times its own fan, so the card calls `nest.set_fan_timer`. For other thermostats Home Assistant runs a short script that waits, then puts the fan back. It keeps running after you close the page but not through a restart of Home Assistant, and it needs an **administrator** account. Hearth uses the same names, so a timer started in either shows in both.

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
