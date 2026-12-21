import { css } from "lit";

export const cardStyles = css`
  :host {
    --hearth-fg: var(--primary-text-color, oklch(20% 0 0));
    --hearth-fg-2: var(--secondary-text-color, oklch(45% 0 0));
    --hearth-bg: var(--ha-card-background, var(--card-background-color, oklch(99% 0 0)));
    --hearth-warm: var(--state-climate-heat-color, oklch(70% .16 50));
    --hearth-cool: var(--state-climate-cool-color, oklch(62% .15 245));
    --hearth-on-tone: oklch(99% 0 0);
    --hearth-quiet: oklch(50% 0 0 / .08);
    --hearth-quiet-hover: oklch(50% 0 0 / .16);
    --hearth-track: oklch(50% 0 0 / .14);
    --hearth-tick: oklch(50% 0 0 / .2);
    --hearth-rim: oklch(100% 0 0 / .6);
    --hearth-ease: cubic-bezier(.2, 0, 0, 1);
    --hearth-fast: 160ms;
    --hearth-standard: 280ms;
    display: block;
    height: 100%;
  }

  :host([dark]) {
    --hearth-track: oklch(100% 0 0 / .1);
    --hearth-tick: oklch(100% 0 0 / .16);
    --hearth-rim: oklch(100% 0 0 / .1);
  }

  button {
    font: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    margin: 0;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }

  button:focus-visible {
    outline: 2px solid var(--hearth-fg);
    outline-offset: 2px;
  }

  p, h2 { margin: 0; }

  ha-card {
    position: relative;
    isolation: isolate;
    height: 100%;
    box-sizing: border-box;
    overflow: hidden;
    border-radius: var(--ha-card-border-radius, 28px);
    container: card / inline-size;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: clamp(12px, 6cqi, 24px);
    color: var(--hearth-fg);
    --hearth-tone: var(--hearth-fg);
  }

  /* Frosted: the theme's own card colour, thinned so the dashboard shows through blurred, with a highlight along the top edge. */
  ha-card[data-surface="frosted"] {
    background: linear-gradient(180deg, color-mix(in srgb, var(--hearth-bg) 78%, transparent), color-mix(in srgb, var(--hearth-bg) 66%, transparent));
    -webkit-backdrop-filter: var(--ha-card-backdrop-filter, blur(24px) saturate(160%));
    backdrop-filter: var(--ha-card-backdrop-filter, blur(24px) saturate(160%));
  }

  ha-card[data-surface="frosted"]::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    box-shadow: inset 0 1px 0 var(--hearth-rim);
    pointer-events: none;
  }

  ha-card[data-tone="warm"] { --hearth-tone: var(--hearth-warm); }
  ha-card[data-tone="cool"] { --hearth-tone: var(--hearth-cool); }

  .warning {
    color: var(--hearth-fg-2);
    font-size: 14px;
  }

  /* Warm light from the top while heating, cool from the bottom while cooling, and a faint wash of either while a heat or cool mode holds; the flashes pulse once on a change. */
  .glow {
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    opacity: 0;
    transition: opacity 900ms var(--hearth-ease);
  }

  .glow.rest[data-on] { opacity: .42; }
  .glow.rest[data-hint] { opacity: .16; }

  .glow.warm {
    background:
      radial-gradient(110% 62% at 50% -6%, oklch(80% .15 58 / .95), oklch(80% .15 58 / 0) 70%),
      radial-gradient(60% 34% at 50% 0%, oklch(86% .12 70 / .8), transparent 80%);
  }

  .glow.cool {
    background:
      radial-gradient(110% 62% at 50% 106%, oklch(70% .15 248 / .9), oklch(70% .15 248 / 0) 70%),
      radial-gradient(60% 34% at 50% 100%, oklch(82% .1 230 / .75), transparent 80%);
  }

  .glow.flash { mix-blend-mode: plus-lighter; transition: none; }
  :host([dark]) .glow.flash { mix-blend-mode: screen; }
  :host([dark]) .glow.rest[data-on] { opacity: .3; }
  :host([dark]) .glow.rest[data-hint] { opacity: .12; }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 28px;
  }

  .name {
    font-size: 16px;
    font-weight: 500;
    line-height: 1.3;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .end {
    display: flex;
    align-items: center;
    gap: 2px;
    margin-right: -4px;
    flex: none;
  }

  .icon-button, .unit {
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    color: var(--hearth-fg-2);
    font-size: 14px;
    transition: background-color var(--hearth-fast) var(--hearth-ease), color var(--hearth-fast) var(--hearth-ease);
  }

  .icon-button[aria-pressed="true"], .icon-button[aria-expanded="true"] { color: var(--hearth-fg); }

  @media (hover: hover) {
    .icon-button:hover { background: var(--hearth-quiet-hover); color: var(--hearth-fg); }
  }

  .icon { display: block; flex: none; }

  /* The rolling target: each digit is a column of 0 to 9 that slides to its value. */
  .reading {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    font-size: clamp(40px, 22cqi, 72px);
    font-weight: 400;
    letter-spacing: -.03em;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    transition: opacity var(--hearth-standard) var(--hearth-ease);
  }

  ha-card[data-off] .reading { opacity: .45; }

  .number { display: inline-flex; white-space: nowrap; }

  .slot {
    display: inline-block;
    height: 1em;
    overflow: hidden;
  }

  .strip {
    display: flex;
    flex-direction: column;
    transition: transform 450ms var(--hearth-ease);
  }

  .strip > span { height: 1em; }

  .degree {
    font-size: .5em;
    margin-top: .12em;
    color: var(--hearth-fg-2);
  }

  .status {
    min-height: 20px;
    color: var(--hearth-fg-2);
    font-size: 14px;
    line-height: 20px;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .error { color: var(--error-color, oklch(58% .2 27)); white-space: normal; }

  .shimmer[data-active] {
    background: linear-gradient(90deg, var(--hearth-fg-2) 0%, var(--hearth-fg-2) 35%, var(--hearth-fg) 50%, var(--hearth-fg-2) 65%, var(--hearth-fg-2) 100%);
    background-size: 250% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: shimmer 1.4s linear infinite;
  }

  @keyframes shimmer { from { background-position: 100% 0; } to { background-position: -150% 0; } }

  .fan-note {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    color: var(--hearth-fg-2);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  /* Modes */
  .modes {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    gap: 4px;
    min-width: 0;
    flex: none;
  }

  ha-card[data-layout="large"] .modes { justify-content: center; }

  .mode {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    flex: none;
    min-width: 0;
    height: 34px;
    padding: 0 12px;
    border-radius: 999px;
    background: var(--hearth-quiet);
    color: var(--hearth-fg-2);
    font-size: 14px;
    font-weight: 500;
    white-space: nowrap;
    transition: background-color var(--hearth-fast) var(--hearth-ease), color var(--hearth-fast) var(--hearth-ease), transform var(--hearth-fast) var(--hearth-ease);
  }

  .modes[data-icons] .mode { padding: 0; width: 42px; }
  .modes[data-icons] .mode span { display: none; }

  .mode[aria-checked="true"] { background: var(--hearth-fg); color: var(--hearth-bg); }
  .mode[data-mode="heat"][aria-checked="true"] { background: var(--hearth-warm); color: var(--hearth-on-tone); }
  .mode[data-mode="cool"][aria-checked="true"] { background: var(--hearth-cool); color: var(--hearth-on-tone); }
  ha-card[data-off] .mode[aria-checked="true"] { background: var(--hearth-quiet); color: var(--hearth-fg-2); }

  @media (hover: hover) {
    .mode:hover:not([aria-checked="true"]) { background: var(--hearth-quiet-hover); color: var(--hearth-fg); }
  }

  .mode:active, .step:active:not(:disabled), .icon-button:active { transform: scale(.94); }
  .step:active:not(:disabled) { transform: scale(.9); }

  /* Arrows: the reading on the left, where its first digit always starts, and the arrows stacked to its right. */
  .arrows {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas: "readout up" "readout down";
    align-items: center;
    align-content: center;
    gap: 0 12px;
    padding: 4px 0;
  }

  .arrows .readout { grid-area: readout; display: grid; justify-items: start; gap: 2px; min-width: 0; max-width: 100%; }
  .arrows .reading { justify-content: flex-start; font-size: clamp(40px, 15cqi, 64px); }
  .arrows .status { text-align: start; }
  .arrows .step[data-dir="up"] { grid-area: up; align-self: end; }
  .arrows .step[data-dir="down"] { grid-area: down; align-self: start; }

  .step {
    display: grid;
    place-items: center;
    width: 56px;
    height: 44px;
    margin-right: -8px;
    border-radius: 999px;
    color: var(--hearth-fg);
    transition: background-color var(--hearth-fast) var(--hearth-ease), opacity var(--hearth-fast) var(--hearth-ease), transform var(--hearth-fast) var(--hearth-ease);
  }

  @media (hover: hover) {
    .step:hover:not(:disabled) { background: var(--hearth-quiet-hover); }
  }

  .step:disabled, .chev:disabled { opacity: .3; cursor: default; }

  @container card (min-width: 380px) {
    .arrows .status { font-size: 15px; }
    .arrows .step { width: 64px; height: 48px; }
  }

  /* Dial */
  .dial-body {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .dial-area {
    width: 100%;
    max-height: 380px;
    aspect-ratio: 1;
    flex: 0 1 auto;
    min-height: 0;
    container-type: size;
    display: grid;
  }

  ha-card[data-wide] .dial-body {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    align-items: center;
    gap: 16px;
  }

  ha-card[data-wide] .dial-area { aspect-ratio: auto; height: 100%; max-height: none; }

  /* Wide large: the dial as large as the height allows, and the modes stacked beside it, sharing the widest one's width. */
  ha-card[data-layout="wide_large"] { padding-bottom: clamp(8px, 3cqi, 14px); }

  ha-card[data-layout="wide_large"] .dial-body {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    justify-items: center;
    container-type: size;
    height: min(52cqi, 240px);
  }

  ha-card[data-layout="wide_large"] .dial-area { width: min(100cqh, 62cqw); height: min(100cqh, 62cqw); max-height: none; aspect-ratio: auto; }
  ha-card[data-layout="wide_large"] .dial-body > .error { grid-column: 1 / -1; }

  ha-card[data-layout="wide_large"] .modes {
    flex-direction: column;
    flex-wrap: nowrap;
    gap: clamp(4px, 2.5cqh, 8px);
  }

  ha-card[data-layout="wide_large"] .mode { justify-content: flex-start; height: clamp(30px, 13cqh, 40px); padding: 0 16px 0 14px; }

  .side {
    display: grid;
    justify-items: start;
    gap: 4px;
    min-width: 0;
  }

  .side .caption { color: var(--hearth-fg-2); font-size: 14px; }
  .side .indoor { display: flex; align-items: flex-start; font-size: clamp(36px, 14cqi, 72px); letter-spacing: -.03em; line-height: 1; font-variant-numeric: tabular-nums; }
  .side .status { text-align: start; }

  .dial {
    position: relative;
    width: min(100cqw, 100cqh);
    aspect-ratio: 1;
    margin: auto;
    container: dial / inline-size;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
    cursor: grab;
    --dial-tone: color-mix(in oklch, var(--hearth-fg) 62%, transparent);
  }

  .dial[data-tone="warm"] { --dial-tone: var(--hearth-warm); }
  .dial[data-tone="cool"] { --dial-tone: var(--hearth-cool); }
  .dial[data-tone="off"] { --dial-tone: oklch(50% 0 0 / .3); }
  .dial[data-disabled] { cursor: default; }
  .dial[data-dragging] { cursor: grabbing; }

  .face {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }

  .track, .fill { fill: none; stroke-width: 10; stroke-linecap: round; }
  .track { stroke: var(--hearth-track); }
  .fill { stroke: var(--dial-tone); transition: stroke var(--hearth-standard) var(--hearth-ease); }

  .ticks line {
    stroke: var(--hearth-tick);
    stroke-width: 2;
    stroke-linecap: round;
    transition: stroke var(--hearth-fast) var(--hearth-ease);
  }

  .ticks line[data-lit] { stroke: var(--dial-tone); }

  .dial[data-range][data-tone="neutral"] { --dial-tone: color-mix(in oklch, var(--hearth-fg) 34%, transparent); }

  .current { fill: var(--hearth-fg); stroke: var(--hearth-bg); stroke-width: 2; }

  .handle { outline: none; cursor: grab; }
  .hit { fill: transparent; }

  .knob {
    fill: oklch(99% 0 0);
    stroke: var(--dial-tone);
    stroke-width: 2.5;
    filter: drop-shadow(0 1px 2px oklch(0% 0 0 / .3));
    transform-box: fill-box;
    transform-origin: center;
    transition: transform 220ms var(--hearth-ease), stroke var(--hearth-standard) var(--hearth-ease), fill var(--hearth-standard) var(--hearth-ease);
  }

  .dial:not([data-tone="off"]) .handle[data-end="low"] .knob { stroke: var(--hearth-warm); }
  .dial:not([data-tone="off"]) .handle[data-end="high"] .knob { stroke: var(--hearth-cool); }
  .dial[data-dragging] .knob { transform: scale(1.3); }
  .handle:focus-visible .knob { stroke: var(--hearth-fg); stroke-width: 3.5; }
  .dial[data-disabled] .knob { fill: oklch(92% 0 0); }

  .centre {
    position: absolute;
    inset: 20% 18% 24%;
    display: grid;
    place-content: center;
    justify-items: center;
    gap: 2px;
    text-align: center;
    pointer-events: none;
  }

  /* The degree hangs off the digits, so the digits themselves sit on the dial's centre line. */
  .centre .reading { position: relative; font-size: 26cqi; }
  .centre .reading[data-range] { font-size: 13cqi; }
  .centre .reading .degree { position: absolute; left: 100%; top: 0; margin: .12em 0 0 .02em; }
  .centre .action { color: var(--hearth-fg-2); font-size: clamp(11px, 5.6cqi, 15px); font-weight: 500; white-space: nowrap; }
  .centre .indoor-line { color: var(--hearth-fg-2); font-size: clamp(11px, 5.4cqi, 15px); font-variant-numeric: tabular-nums; white-space: nowrap; }
  .centre .fan-note { font-size: clamp(10px, 5cqi, 13px); }

  /* Chevrons sit in the gap at the bottom of the arc, for a tap instead of a drag. */
  .buttons {
    position: absolute;
    left: 50%;
    bottom: 5%;
    display: flex;
    gap: 6cqi;
    transform: translateX(-50%);
  }

  .chev {
    display: grid;
    place-items: center;
    width: clamp(40px, 17cqi, 48px);
    aspect-ratio: 1;
    border-radius: 50%;
    color: var(--hearth-fg-2);
    transition: color var(--hearth-fast) var(--hearth-ease), background-color var(--hearth-fast) var(--hearth-ease), transform var(--hearth-fast) var(--hearth-ease), opacity var(--hearth-fast) var(--hearth-ease);
  }

  @media (hover: hover) {
    .chev:hover:not(:disabled) { color: var(--hearth-fg); background: var(--hearth-quiet); }
  }

  .chev:active:not(:disabled) { color: var(--hearth-fg); transform: scale(.88); }

  /* Presets and fan, in a sheet from the header; it sits in the top layer, so the card's rounded clip never cuts it. */
  .sheet, .history {
    position: fixed;
    inset: auto;
    margin: 0;
    box-sizing: border-box;
    width: min(340px, calc(100vw - 16px));
    max-height: calc(100dvh - 16px);
    overflow: auto;
    overscroll-behavior: contain;
    padding: 16px;
    border: 0;
    border-radius: min(var(--ha-card-border-radius, 24px), 24px);
    background: var(--hearth-bg);
    color: var(--hearth-fg);
    box-shadow: 0 12px 40px oklch(0% 0 0 / .18), 0 0 0 1px var(--divider-color, oklch(50% 0 0 / .12));
    font-family: var(--ha-font-family-body, inherit);
  }

  .sheet:popover-open { display: grid; gap: 16px; }
  .history { width: min(400px, calc(100vw - 16px)); }
  .history:popover-open { display: grid; gap: 12px; }

  .group { display: grid; gap: 8px; }
  .label { color: var(--hearth-fg-2); font-size: 12px; font-weight: 500; }
  .chips { display: flex; flex-wrap: wrap; gap: 6px; }

  .chip {
    display: inline-flex;
    align-items: center;
    min-height: 36px;
    padding: 0 14px;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px oklch(50% 0 0 / .24);
    color: var(--hearth-fg-2);
    font-size: 14px;
    font-weight: 500;
    white-space: nowrap;
    transition: background-color var(--hearth-fast) var(--hearth-ease), color var(--hearth-fast) var(--hearth-ease), box-shadow var(--hearth-fast) var(--hearth-ease);
  }

  @media (hover: hover) {
    .chip:hover:not(:disabled, [aria-checked="true"]) { background: oklch(50% 0 0 / .1); color: var(--hearth-fg); }
  }

  .chip[aria-checked="true"] { background: var(--hearth-fg); box-shadow: none; color: var(--hearth-bg); }
  .chip:disabled { opacity: .5; cursor: default; }

  .check {
    display: inline-grid;
    place-items: center;
    width: 0;
    margin-left: -2px;
    opacity: 0;
    overflow: hidden;
    transition: width var(--hearth-fast) var(--hearth-ease), margin var(--hearth-fast) var(--hearth-ease), opacity var(--hearth-fast) var(--hearth-ease);
  }

  .chip[aria-checked="true"] .check { width: 14px; margin: 0 6px 0 -4px; opacity: 1; }

  .fan { display: grid; gap: 14px; }

  .spin {
    display: inline-block;
    flex: none;
    width: 12px;
    height: 12px;
    box-sizing: border-box;
    border: 2px solid currentColor;
    border-right-color: transparent;
    border-radius: 50%;
    animation: spin .7s linear infinite;
  }

  .mode .spin { width: 16px; height: 16px; }

  @keyframes spin { to { transform: rotate(1turn); } }

  .run { display: grid; gap: 2px; }
  .run-value { display: grid; gap: 2px; margin-bottom: 4px; }
  .run-value output { display: flex; align-items: center; gap: 8px; font-size: 24px; font-weight: 500; letter-spacing: -.01em; line-height: 1.2; font-variant-numeric: tabular-nums; }
  .run-value output .spin { width: 16px; height: 16px; }
  .run .label { margin-bottom: 2px; }
  .run-value span { color: var(--hearth-fg-2); font-size: 13px; font-variant-numeric: tabular-nums; }

  /* The timer slider: a 44px hit area round a 10px track that fills in the card's tone. */
  .stops {
    position: relative;
    height: 44px;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
    cursor: pointer;
    outline: none;
    --thumb: 26px;
  }

  .stops[aria-disabled] { cursor: default; opacity: .5; }

  .rail {
    position: absolute;
    top: 50%;
    left: calc(var(--thumb) / 2);
    right: calc(var(--thumb) / 2);
    height: 10px;
    margin-top: -5px;
  }

  .rail::before, .filled {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 5px;
  }

  .rail::before { left: calc(var(--thumb) / -2); right: calc(var(--thumb) / -2); background: var(--hearth-track); }

  .filled {
    left: calc(var(--thumb) / -2);
    width: calc(var(--at) + var(--thumb) / 2);
    background: var(--hearth-tone);
    transition: width 140ms var(--hearth-ease), background-color var(--hearth-standard) var(--hearth-ease);
  }

  .dot {
    position: absolute;
    top: 50%;
    width: 4px;
    height: 4px;
    margin: -2px 0 0 -2px;
    border-radius: 50%;
    background: var(--hearth-fg-2);
    opacity: .45;
    transition: background-color 140ms var(--hearth-ease), opacity 140ms var(--hearth-ease);
  }

  .dot[data-filled] { background: var(--hearth-bg); opacity: .7; }

  .thumb {
    position: absolute;
    top: 50%;
    left: var(--at);
    width: var(--thumb);
    height: var(--thumb);
    margin: calc(var(--thumb) / -2) 0 0 calc(var(--thumb) / -2);
    border-radius: 50%;
    background: oklch(99% 0 0);
    box-shadow: 0 1px 2px oklch(0% 0 0 / .2), 0 3px 10px oklch(0% 0 0 / .16), 0 0 0 .5px oklch(0% 0 0 / .08);
    transition: left 140ms var(--hearth-ease), transform 180ms var(--hearth-ease);
  }

  .stops[data-dragging] .thumb { transform: scale(1.12); }
  .stops:focus-visible .thumb { box-shadow: 0 0 0 3px var(--hearth-bg), 0 0 0 5px var(--hearth-fg); }

  .stop-marks { position: relative; height: 16px; margin: -4px 13px 0; color: var(--hearth-fg-2); font-size: 11px; font-variant-numeric: tabular-nums; }
  .stop-marks span { position: absolute; transform: translateX(-50%); transition: color var(--hearth-fast) var(--hearth-ease); }
  .stop-marks span:first-child { transform: none; margin-left: -6px; }
  .stop-marks span:last-child { transform: none; right: -6px; left: auto !important; }
  .stop-marks span[data-on] { color: var(--hearth-fg); }

  /* History */
  .history-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .history-head h3 { margin: 0; font-size: 16px; font-weight: 500; }

  .segmented { display: inline-flex; padding: 2px; border-radius: 999px; background: var(--hearth-quiet); }

  .segmented button {
    min-height: 28px;
    padding: 0 12px;
    border-radius: 999px;
    color: var(--hearth-fg-2);
    font-size: 13px;
    font-weight: 500;
    transition: background-color var(--hearth-fast) var(--hearth-ease), color var(--hearth-fast) var(--hearth-ease);
  }

  .segmented button[aria-checked="true"] { background: var(--hearth-bg); color: var(--hearth-fg); box-shadow: 0 1px 3px oklch(0% 0 0 / .14); }

  .stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin: 0; }
  .stats div { display: grid; gap: 2px; }
  .stats dt { color: var(--hearth-fg-2); font-size: 12px; }
  .stats dd { margin: 0; font-size: 18px; font-weight: 500; font-variant-numeric: tabular-nums; }

  .scrub { position: absolute; top: 0; left: 0; right: 0; margin: 0; color: var(--hearth-fg); font-size: 12px; font-weight: 500; text-align: center; font-variant-numeric: tabular-nums; pointer-events: none; }

  .chart { position: relative; aspect-ratio: 340 / 168; color: var(--hearth-tone); transition: opacity var(--hearth-standard) var(--hearth-ease); }
  .chart[data-loading] svg { opacity: .5; }
  .chart svg { display: block; width: 100%; height: 100%; overflow: visible; touch-action: pan-y; transition: opacity var(--hearth-standard) var(--hearth-ease); }
  .chart .grid line { stroke: var(--hearth-track); stroke-width: 1; }
  .chart .grid text { fill: var(--hearth-fg-2); font-size: 10px; font-variant-numeric: tabular-nums; }
  .chart .room-line { fill: none; stroke: currentColor; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
  .chart .area { fill: url(#hearth-area); stroke: none; }
  .chart .target-line { fill: none; stroke: var(--hearth-fg-2); stroke-width: 1.5; stroke-dasharray: 4 3; opacity: .8; }
  .chart .crosshair { stroke: var(--hearth-fg-2); stroke-width: 1; opacity: .5; }
  .chart .hover-dot { fill: currentColor; stroke: var(--hearth-bg); stroke-width: 2; }

  .chart-note {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 0 24px;
    color: var(--hearth-fg-2);
    font-size: 13px;
    text-align: center;
  }

  .chart-note p { display: flex; align-items: center; gap: 8px; margin: 0; }
  .chart-note small { max-width: 100%; font-size: 11px; opacity: .8; overflow-wrap: anywhere; }

  .history-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .legend { display: inline-flex; align-items: center; gap: 6px; color: var(--hearth-fg-2); font-size: 12px; }
  .key { display: inline-block; width: 14px; height: 0; border-top: 2px solid var(--hearth-tone); }
  .key.target { margin-left: 8px; border-top: 1.5px dashed var(--hearth-fg-2); }
  .link { color: var(--primary-color, var(--hearth-fg)); font-size: 13px; font-weight: 500; }

  @media (hover: hover) {
    .link:hover { text-decoration: underline; }
    .segmented button:hover:not([aria-checked="true"]) { color: var(--hearth-fg); }
  }

  .note { color: var(--hearth-fg-2); font-size: 12px; line-height: 1.45; }

  /* Compact: the target leads with power in its corner, the name and state under it, and minus and plus along the bottom. */
  ha-card[data-layout="compact"] { gap: 4px; padding: 10px; }

  .compact-top, .compact-text { min-width: 0; padding-inline: clamp(4px, 4cqi, 10px); }

  .compact-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 4px;
    padding-top: clamp(4px, 4cqi, 10px);
  }

  .compact-top .reading { justify-content: flex-start; font-size: clamp(36px, 24cqi, 60px); }
  .compact-top .reading[data-range] { font-size: clamp(24px, 14cqi, 40px); }
  .compact-top .power { margin: -4px -6px 0 0; }
  .compact-text { display: grid; margin-top: auto; }
  ha-card[data-layout="compact"] .status { min-height: 0; text-align: start; font-size: clamp(11px, 6.5cqi, 14px); }
  ha-card[data-layout="compact"] .error { white-space: nowrap; }

  .adjust-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; height: clamp(34px, 20cqi, 44px); flex: none; margin-top: 4px; }

  .adjust {
    display: grid;
    place-items: center;
    border: 1px solid oklch(0% 0 0 / .06);
    border-radius: max(8px, calc(var(--ha-card-border-radius, 28px) - 10px));
    background: oklch(100% 0 0 / .46);
    box-shadow: inset 0 1px 0 oklch(100% 0 0 / .5);
    color: var(--hearth-fg);
    transition: background-color var(--hearth-fast) var(--hearth-ease), opacity var(--hearth-fast) var(--hearth-ease), transform var(--hearth-fast) var(--hearth-ease);
  }

  :host([dark]) .adjust { border-color: oklch(100% 0 0 / .09); background: oklch(100% 0 0 / .1); box-shadow: inset 0 1px 0 oklch(100% 0 0 / .08); }
  .adjust:disabled { opacity: .4; cursor: default; }
  .adjust:active:not(:disabled) { transform: scale(.96); }

  @container card (max-width: 260px) {
    .status { font-size: 12px; }
    .name { font-size: 14px; }
  }

  @container card (max-width: 220px) {
    .unit { display: none; }
    .arrows { gap: 0; }
    .arrows .step { width: 30px; height: 36px; }
    .arrows .reading { font-size: 34px; }
  }

  @media (prefers-reduced-motion: reduce) {
    *, .glow, .strip, .fill, .knob, .ticks line, .chip, .check, .thumb, .filled { transition: none !important; }
    .shimmer[data-active] { animation: none; }
    .spin { animation-duration: 2s; }
    .dial[data-dragging] .knob, .stops[data-dragging] .thumb, .mode:active, .step:active, .icon-button:active, .chev:active, .adjust:active { transform: none; }
  }
`;
