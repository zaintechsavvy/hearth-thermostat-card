import { nothing, svg } from "lit";
import { valueAt, type ClimateHistory, type HistoryPoint } from "./history";

/** The chart's drawing box, and the room kept for the axis labels. */
export const CHART = { width: 340, height: 168, left: 30, right: 6, top: 22, bottom: 22 } as const;

const STEPS = [0.5, 1, 2, 5, 10, 20];

/** A scale that covers the values in at most four whole steps, and at least two degrees, so a flat day isn't a jagged one. */
export function chartScale(values: number[]) {
  let min = Math.min(...values), max = Math.max(...values);
  if (max - min < 2) {
    const middle = (min + max) / 2;
    min = middle - 1;
    max = middle + 1;
  }
  const step = STEPS.find(gap => (Math.ceil(max / gap) - Math.floor(min / gap)) <= 4) ?? 50;
  const low = Math.floor(min / step) * step, high = Math.ceil(max / step) * step;
  const ticks: number[] = [];
  for (let value = low; value <= high + 1e-9; value += step) ticks.push(Number(value.toFixed(2)));
  return { low, high, ticks };
}

/** Local times to label the time axis with: whole hours a few apart over a day or less, each midnight over longer. */
export function timeTicks(start: number, end: number) {
  const hours = (end - start) / 3_600_000;
  const every = hours <= 4 ? 1 : hours <= 12 ? 3 : hours <= 36 ? 6 : 0;
  const ticks: number[] = [];
  const at = new Date(start);
  at.setMinutes(0, 0, 0);
  if (!every) at.setHours(0);
  while (at.getTime() < end) {
    if (at.getTime() > start && (!every || at.getHours() % every === 0)) ticks.push(at.getTime());
    if (every) at.setHours(at.getHours() + 1);
    else at.setDate(at.getDate() + 1);
  }
  return { ticks, daily: !every };
}

export function chartX(t: number, data: Pick<ClimateHistory, "start" | "end">) {
  return CHART.left + (t - data.start) / Math.max(1, data.end - data.start) * (CHART.width - CHART.left - CHART.right);
}

/** The time under a point on the chart, as a share of its width. */
export function chartTime(share: number, data: Pick<ClimateHistory, "start" | "end">) {
  const x = share * CHART.width;
  const inner = (x - CHART.left) / (CHART.width - CHART.left - CHART.right);
  return data.start + Math.min(1, Math.max(0, inner)) * (data.end - data.start);
}

/** Straight lines between readings, broken where a reading is missing. */
function linePath(points: HistoryPoint[], x: (t: number) => number, y: (v: number) => number) {
  let path = "", open = false;
  for (const { t, v } of points) {
    if (v === null) { open = false; continue; }
    path += `${open ? "L" : "M"}${x(t).toFixed(1)} ${y(v).toFixed(1)}`;
    open = true;
  }
  return path;
}

/** A setpoint holds until it is changed, so it steps instead of sloping. */
function stepPath(points: HistoryPoint[], x: (t: number) => number, y: (v: number) => number) {
  let path = "", last: number | null = null;
  for (const { t, v } of points) {
    if (last !== null) path += `H${x(t).toFixed(1)}`;
    if (v !== null) path += last === null ? `M${x(t).toFixed(1)} ${y(v).toFixed(1)}` : `V${y(v).toFixed(1)}`;
    last = v;
  }
  return path;
}

export interface ChartOptions {
  format: (value: number) => string;
  /** The time a finger or the pointer is over, for its crosshair. */
  hover: number | null;
}

export function historyChart(data: ClimateHistory, { format, hover }: ChartOptions) {
  const values = [data.current, ...data.targets].flat().map(point => point.v).filter((v): v is number => v !== null);
  const { low, high, ticks } = chartScale(values);
  const x = (t: number) => chartX(t, data);
  const y = (v: number) => CHART.top + (high - v) / Math.max(1e-6, high - low) * (CHART.height - CHART.top - CHART.bottom);
  const line = linePath(data.current, x, y);
  const firstLast = data.current.filter(point => point.v !== null);
  const area = line && firstLast.length > 1
    ? `${line}L${x(firstLast[firstLast.length - 1].t).toFixed(1)} ${y(low).toFixed(1)}L${x(firstLast[0].t).toFixed(1)} ${y(low).toFixed(1)}Z`
    : "";
  const axis = timeTicks(data.start, data.end);
  const time = new Intl.DateTimeFormat(undefined, axis.daily ? { weekday: "short" } : { hour: "numeric" });
  const hovered = hover === null ? null : valueAt(data.current, hover);

  return svg`
    <defs>
      <linearGradient id="hearth-area" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="currentColor" stop-opacity=".18" />
        <stop offset="1" stop-color="currentColor" stop-opacity="0" />
      </linearGradient>
    </defs>
    <g class="grid">
      ${ticks.map(tick => svg`
        <line x1=${CHART.left} x2=${CHART.width - CHART.right} y1=${y(tick)} y2=${y(tick)} />
        <text x=${CHART.left - 6} y=${y(tick)} text-anchor="end" dominant-baseline="middle">${format(tick)}°</text>`)}
      ${axis.ticks.map(tick => svg`
        <text x=${x(tick)} y=${CHART.height - 6} text-anchor="middle">${time.format(tick)}</text>`)}
    </g>
    ${data.targets.map(points => svg`<path class="target-line" d=${stepPath(points, x, y)} />`)}
    ${area ? svg`<path class="area" d=${area} />` : nothing}
    <path class="room-line" d=${line} />
    ${hover !== null ? svg`
      <line class="crosshair" x1=${x(hover)} x2=${x(hover)} y1=${CHART.top} y2=${CHART.height - CHART.bottom} />
      ${hovered !== null ? svg`<circle class="hover-dot" cx=${x(hover)} cy=${y(hovered)} r="3.5" />` : nothing}` : nothing}
  `;
}
