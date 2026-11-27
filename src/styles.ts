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
    --hearth-tick: oklch(50% 0 0 / .32);
    --hearth-ease: cubic-bezier(.2, 0, 0, 1);
    --hearth-fast: 160ms;
    --hearth-standard: 280ms;
    display: block;
    height: 100%;
  }

  :host([dark]) {
    --hearth-track: oklch(100% 0 0 / .1);
    --hearth-tick: oklch(100% 0 0 / .26);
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
  }

  .warning {
    color: var(--hearth-fg-2);
    font-size: 14px;
  }

  /* Warm light from the top while heating, cool from the bottom while cooling; the flashes pulse once on a change. */
  .glow {
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    opacity: 0;
    transition: opacity 900ms var(--hearth-ease);
  }

  .glow.rest[data-on] { opacity: .42; }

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
    letter-spacing: -.035em;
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
    transition: transform 450ms cubic-bezier(.3, 1.3, .5, 1);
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
    justify-content: center;
    gap: 4px;
    min-width: 0;
    flex: none;
  }

  .mode {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    flex: 1 1 auto;
    min-width: 0;
    max-width: 132px;
    height: 36px;
    padding: 0 12px;
    border-radius: 999px;
    background: var(--hearth-quiet);
    color: var(--hearth-fg-2);
    font-size: 14px;
    font-weight: 500;
    white-space: nowrap;
    transition: background-color var(--hearth-fast) var(--hearth-ease), color var(--hearth-fast) var(--hearth-ease);
  }

  .modes[data-icons] .mode { padding: 0; max-width: 48px; }
  .modes[data-icons] .mode span { display: none; }

  .mode[aria-checked="true"] { background: var(--hearth-fg); color: var(--hearth-bg); }
  .mode[data-mode="heat"][aria-checked="true"] { background: var(--hearth-warm); color: var(--hearth-on-tone); }
  .mode[data-mode="cool"][aria-checked="true"] { background: var(--hearth-cool); color: var(--hearth-on-tone); }
  ha-card[data-off] .mode[aria-checked="true"] { background: var(--hearth-quiet); color: var(--hearth-fg-2); }

  @media (hover: hover) {
    .mode:hover:not([aria-checked="true"]) { background: var(--hearth-quiet-hover); color: var(--hearth-fg); }
  }

  .mode:active, .step:active:not(:disabled), .icon-button:active { transform: scale(.94); }

  /* Arrows: either side of the reading on a narrow card, stacked to its right on a wide one. */
  .arrows {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    grid-template-areas: "down readout up";
    align-items: center;
    justify-items: center;
    gap: clamp(2px, 3cqi, 14px);
    padding: 4px 0;
  }

  .arrows .readout { grid-area: readout; display: grid; justify-items: center; gap: 2px; min-width: 0; max-width: 100%; }
  .arrows .step[data-dir="up"] { grid-area: up; }
  .arrows .step[data-dir="down"] { grid-area: down; }

  .step {
    display: grid;
    place-items: center;
    width: clamp(40px, 14cqi, 56px);
    height: clamp(40px, 14cqi, 52px);
    border-radius: 999px;
    color: var(--hearth-fg);
    transition: background-color var(--hearth-fast) var(--hearth-ease), opacity var(--hearth-fast) var(--hearth-ease);
  }

  @media (hover: hover) {
    .step:hover:not(:disabled) { background: var(--hearth-quiet-hover); }
  }

  .step:disabled, .round:disabled { opacity: .3; cursor: default; }

  @container card (min-width: 380px) {
    .arrows {
      grid-template-columns: minmax(0, 1fr) auto;
      grid-template-areas: "readout up" "readout down";
      gap: 4px 16px;
    }
    .arrows .readout { justify-items: start; justify-self: start; }
    .arrows .step { justify-self: end; }
    .arrows .reading { font-size: clamp(44px, 13cqi, 64px); justify-content: flex-start; }
    .arrows .status { text-align: start; font-size: 15px; }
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

  .side {
    display: grid;
    justify-items: start;
    gap: 4px;
    min-width: 0;
  }

  .side .caption { color: var(--hearth-fg-2); font-size: 14px; }
  .side .indoor { display: flex; align-items: flex-start; font-size: clamp(36px, 14cqi, 72px); letter-spacing: -.035em; line-height: 1; font-variant-numeric: tabular-nums; }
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

  .track, .fill { fill: none; stroke-width: 14; stroke-linecap: round; }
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

  .handle {
    fill: oklch(99% 0 0);
    stroke: var(--dial-tone);
    stroke-width: 4;
    filter: drop-shadow(0 1px 3px oklch(0% 0 0 / .28));
    transform-box: fill-box;
    transform-origin: center;
    outline: none;
    transition: transform var(--hearth-fast) var(--hearth-ease), stroke var(--hearth-standard) var(--hearth-ease);
  }

  .dial:not([data-tone="off"]) .handle[data-end="low"] { stroke: var(--hearth-warm); }
  .dial:not([data-tone="off"]) .handle[data-end="high"] { stroke: var(--hearth-cool); }
  .dial[data-dragging] .handle { transform: scale(1.18); }
  .handle:focus-visible { stroke: var(--hearth-fg); stroke-width: 6; }
  .dial[data-disabled] .handle { fill: oklch(92% 0 0); }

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

  .centre .reading { font-size: 26cqi; margin-left: .25em; }
  .centre .reading[data-range] { font-size: 13cqi; margin-left: .2em; }
  .centre .action { color: var(--hearth-fg-2); font-size: clamp(11px, 5.6cqi, 15px); font-weight: 500; white-space: nowrap; }
  .centre .indoor-line { color: var(--hearth-fg-2); font-size: clamp(11px, 5.4cqi, 15px); font-variant-numeric: tabular-nums; white-space: nowrap; }
  .centre .fan-note { font-size: clamp(10px, 5cqi, 13px); }

  /* Minus and plus sit in the gap at the bottom of the arc, for a tap instead of a drag. */
  .buttons {
    position: absolute;
    left: 50%;
    bottom: 4%;
    display: flex;
    gap: 8cqi;
    transform: translateX(-50%);
  }

  .round {
    display: grid;
    place-items: center;
    width: clamp(34px, 17cqi, 48px);
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--hearth-quiet);
    color: var(--hearth-fg);
    transition: background-color var(--hearth-fast) var(--hearth-ease), opacity var(--hearth-fast) var(--hearth-ease);
  }

  @media (hover: hover) {
    .round:hover:not(:disabled) { background: var(--hearth-quiet-hover); }
  }

  .round:active:not(:disabled) { background: oklch(50% 0 0 / .2); }

  /* Presets and fan, in a sheet from the header; it sits in the top layer, so the card's rounded clip never cuts it. */
  .sheet {
    position: fixed;
    inset: auto;
    margin: 0;
    box-sizing: border-box;
    width: min(340px, calc(100vw - 16px));
    max-height: calc(100vh - 16px);
    overflow: auto;
    padding: 16px;
    border: 0;
    border-radius: min(var(--ha-card-border-radius, 24px), 24px);
    background: var(--hearth-bg);
    color: var(--hearth-fg);
    box-shadow: 0 12px 40px oklch(0% 0 0 / .18), 0 0 0 1px var(--divider-color, oklch(50% 0 0 / .12));
    font-family: var(--ha-font-family-body, inherit);
  }

  .sheet:popover-open { display: grid; gap: 16px; }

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

  .fan { display: grid; gap: 12px; }

  .run { display: grid; gap: 6px; padding-top: 4px; }
  .run-head { display: flex; justify-content: space-between; font-size: 14px; }
  .run-head output { color: var(--hearth-fg-2); font-variant-numeric: tabular-nums; }

  .slider { position: relative; height: 30px; --fill: 0%; }

  .slider input {
    position: absolute;
    inset: 0;
    width: 100%;
    margin: 0;
    background: transparent;
    -webkit-appearance: none;
    appearance: none;
    cursor: pointer;
  }

  .slider input::-webkit-slider-runnable-track {
    height: 6px;
    border-radius: 3px;
    background: linear-gradient(90deg, var(--hearth-fg) var(--fill), var(--hearth-track) var(--fill));
  }

  .slider input::-moz-range-track { height: 6px; border-radius: 3px; background: var(--hearth-track); }
  .slider input::-moz-range-progress { height: 6px; border-radius: 3px; background: var(--hearth-fg); }

  .slider input::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 26px;
    height: 26px;
    margin-top: -10px;
    border-radius: 50%;
    background: oklch(99% 0 0);
    box-shadow: 0 1px 4px oklch(0% 0 0 / .3);
  }

  .slider input::-moz-range-thumb { width: 26px; height: 26px; border: 0; border-radius: 50%; background: oklch(99% 0 0); box-shadow: 0 1px 4px oklch(0% 0 0 / .3); }
  .slider input:focus-visible { outline: none; }
  .slider input:focus-visible::-webkit-slider-thumb { box-shadow: 0 0 0 3px var(--hearth-fg); }

  .dots { position: absolute; inset: 0 13px; pointer-events: none; }
  .dots span { position: absolute; top: 50%; width: 4px; height: 4px; margin: -2px 0 0 -2px; border-radius: 50%; background: var(--hearth-fg-2); opacity: .6; }
  .dots span[data-filled] { background: var(--hearth-bg); }

  .marks { position: relative; height: 16px; margin: 0 13px; color: var(--hearth-fg-2); font-size: 12px; }
  .marks span { position: absolute; transform: translateX(-50%); }

  .running { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 36px; }
  .left { font-size: 14px; font-variant-numeric: tabular-nums; }

  .stop {
    min-height: 36px;
    padding: 0 16px;
    border-radius: 999px;
    background: oklch(50% 0 0 / .1);
    font-size: 14px;
    font-weight: 500;
  }

  @media (hover: hover) {
    .stop:hover:not(:disabled) { background: oklch(50% 0 0 / .18); }
  }

  .note { color: var(--hearth-fg-2); font-size: 12px; line-height: 1.45; }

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
    *, .glow, .strip, .fill, .handle, .ticks line, .chip, .check { transition: none !important; }
    .shimmer[data-active] { animation: none; }
    .dial[data-dragging] .handle, .mode:active, .step:active, .icon-button:active { transform: none; }
  }
`;
