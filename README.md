# Hearth Thermostat Card

A thermostat card for Home Assistant with a dial you drag, from [Hearth](https://github.com/zaintechsavvy/hearth), an open-source dashboard for Home Assistant. Drag the handle round the arc, tap anywhere on it, or use the − and + buttons. The card sends the new temperature 700 ms after you let go. It also has mode buttons, presets, and a fan timer.

![The dial in the light theme](images/dial-light.png)
![The dial in the dark theme](images/dial-dark.png)

| Presets and fan timer | Arrows layout |
| --- | --- |
| ![Presets and the fan timer in the light theme](images/sheet-light.png) | ![The arrows layout in the light theme](images/arrows-light.png) ![The arrows layout in the dark theme](images/arrows-dark.png) |
| ![Presets and the fan timer in the dark theme](images/sheet-dark.png) | ![A heat/cool thermostat with a handle for each end of its range](images/range-light.png) |

## What it does

- **Dial.** It covers 270° from the thermostat's lowest setting to its highest. You can drag the handle, tap a point on the arc, or press the keys: arrows, Page Up/Down, Home and End. A dot marks the room temperature, and while the system is heating or cooling, the ticks between the room and the target light up. The number on screen stays at what you set until the thermostat reports it, so it doesn't flick back to the old value.
- **Range thermostats.** In `heat_cool` with a low and a high setpoint, the dial gets two handles. − and + move both ends together.
- **Status.** The card shows what the thermostat is doing (Heating, Cooling or Holding) and the indoor temperature and humidity. A warm glow from the top means heating; a cool glow from the bottom means cooling. The glow pulses when you change the target.
- **Modes.** Buttons for Heat, Cool, Auto, Dry and Fan, showing only the ones the thermostat supports. Heat is orange and Cool is blue when selected. The power button turns the thermostat off, and turns it back on in the last mode it ran in.
- **Presets and fan.** These open in a panel from the header. When the fan has `on` and `auto` (or `off`) modes, you can run it until you turn it off, or for a set time from 10 minutes to 12 hours.
- **History.** The chart icon opens Home Assistant's more-info dialog for the thermostat.
- **Layouts.** Choose `dial` or `arrows`. The card fits masonry and sections views. On a wide, short card in a sections view, the dial sits beside the indoor reading.
- **Theming.** The card follows Home Assistant's light and dark themes and your theme's card background, text colours, card radius, and heat and cool colours.
- **Accessibility.** Each handle is a keyboard slider. The card respects reduced motion.

## Install

### HACS

1. In HACS, open the menu (⋮) and choose **Custom repositories**.
2. Add `https://github.com/zaintechsavvy/hearth-thermostat-card` with the type **Dashboard**.
3. Find **Hearth Thermostat Card**, download it, and reload the browser when HACS asks.

### Manually

1. Download `hearth-thermostat-card.js` from the [latest release](https://github.com/zaintechsavvy/hearth-thermostat-card/releases/latest) and put it in `config/www/`.
2. Go to **Settings → Dashboards → ⋮ → Resources** and add `/local/hearth-thermostat-card.js` as a **JavaScript module**.
3. Reload the browser.

## Use

Add the card from the dashboard editor: search for **Hearth Thermostat**. It starts with your first thermostat, and you can change every option in the visual editor. In YAML:

```yaml
type: custom:hearth-thermostat-card
entity: climate.living_room
```

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `entity` | string | required | A `climate` entity. |
| `name` | string | the entity's name | The name in the header. |
| `layout` | `dial` or `arrows` | `dial` | A draggable dial, or a reading with up and down arrows. |
| `show_modes` | boolean | `true` | The row of mode buttons. |
| `show_presets` | boolean | `true` | Presets in the panel from the header. |
| `show_fan` | boolean | `true` | Fan modes and the fan timer in the panel, and the fan note on the card. |
| `show_humidity` | boolean | `true` | Indoor humidity beside the temperature. |

A compact card that leaves out the presets and fan:

```yaml
type: custom:hearth-thermostat-card
entity: climate.hallway
name: Hall
layout: arrows
show_presets: false
show_fan: false
```

In a sections view, the dial card is 12 columns by 8 rows by default, and can go down to 6 by 6. The arrows card is 12 by 4, and can go down to 6 by 3.

## The fan timer

Google Nest runs its own fan timer, so with Nest the card calls `nest.set_fan_timer`. For other thermostats, Home Assistant runs a short script: it waits for the time you chose, then turns the fan back to the mode it was in before. If you change the fan in the meantime, the script ends without touching it. The script keeps running after you close the page. It doesn't survive a restart of Home Assistant, though, so after a restart the fan stays on.

Running a script needs a Home Assistant **administrator** account. Other users can still use every other control, and the card tells them when a timer needs an administrator. To show when the timer ends, the card records the end time as a temporary `sensor.hearth_fan_timer_<thermostat>` state, which also lasts until Home Assistant restarts. Hearth uses the same names, so a timer started from either one shows up in both.

## Develop

```sh
npm ci
npm test        # unit tests: dial maths, configuration, service calls, fan timer
npm run build   # type-checks and writes dist/hearth-thermostat-card.js
```

The built file is committed because HACS installs from `dist/`, and CI checks that it matches the source.

## Credits

This card is a port of the thermostat tile from [Hearth](https://github.com/zaintechsavvy/hearth) (MIT). It's built with [Lit](https://lit.dev), and its icons are from [Lucide](https://lucide.dev) (ISC).

## License

MIT
