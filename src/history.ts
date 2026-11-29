export type HistoryRange = "24h" | "7d";

export const RANGE_MS: Record<HistoryRange, number> = { "24h": 86_400_000, "7d": 7 * 86_400_000 };

/** A reading at a time; a null value is a gap, such as a target while the thermostat is off. */
export interface HistoryPoint { t: number; v: number | null }

export interface ClimateHistory {
  /** Where the chart starts: the range's start, or the first reading if it came later. */
  start: number;
  end: number;
  current: HistoryPoint[];
  /** One step line for a single setpoint, or the low and high of a range. */
  targets: HistoryPoint[][];
}

export type HistoryRows = HistoryRow[];

export interface HistoryStats { low: number; average: number; high: number }

/** One state as Home Assistant's history API sends it, compressed (`s`, `a`, `lu`) or in full. */
interface HistoryRow {
  s?: string;
  a?: Record<string, unknown>;
  lu?: number;
  lc?: number;
  state?: string;
  attributes?: Record<string, unknown>;
  last_updated?: string;
  last_changed?: string;
}

export const historyRequest = (entityId: string, range: HistoryRange, now: number) => ({
  type: "history/history_during_period",
  start_time: new Date(now - RANGE_MS[range]).toISOString(),
  end_time: new Date(now).toISOString(),
  entity_ids: [entityId],
  minimal_response: false,
  no_attributes: false,
  significant_changes_only: false,
});

/** The same history from the REST API, which some setups answer when the WebSocket command fails. */
export const historyPath = (entityId: string, range: HistoryRange, now: number) =>
  `history/period/${new Date(now - RANGE_MS[range]).toISOString()}?${new URLSearchParams({
    filter_entity_id: entityId, end_time: new Date(now).toISOString(), significant_changes_only: "0",
  })}`;

const num = (value: unknown) => typeof value === "number" && Number.isFinite(value) ? value : null;

/** Drops the middle of each steady stretch, so it is two points instead of hundreds and still ends where it changed. */
function squeeze(points: HistoryPoint[]) {
  return points.filter((point, index) => index === 0 || index === points.length - 1
    || point.v !== points[index - 1].v || point.v !== points[index + 1].v);
}

/** The thermostat's room temperature and setpoints over a range, each carried on to `end`. */
export function parseHistory(rows: HistoryRow[] | undefined, start: number, end: number): ClimateHistory {
  const current: HistoryPoint[] = [], single: HistoryPoint[] = [], low: HistoryPoint[] = [], high: HistoryPoint[] = [];
  let attributes: Record<string, unknown> = {};
  for (const row of rows ?? []) {
    const state = row.s ?? row.state;
    attributes = row.a ?? row.attributes ?? attributes;
    const seconds = row.lu ?? row.lc;
    const t = Math.max(start, seconds !== undefined ? seconds * 1000 : Date.parse(row.last_updated ?? row.last_changed ?? ""));
    if (!Number.isFinite(t) || !state) continue;
    const off = state === "off" || state === "unavailable" || state === "unknown";
    const room = num(attributes.current_temperature);
    if (room !== null || current.length) current.push({ t, v: state === "unavailable" ? null : room });
    single.push({ t, v: off ? null : num(attributes.temperature) });
    low.push({ t, v: off ? null : num(attributes.target_temp_low) });
    high.push({ t, v: off ? null : num(attributes.target_temp_high) });
  }
  const carry = (points: HistoryPoint[]) => {
    const last = points[points.length - 1];
    return last ? squeeze(last.t < end ? [...points, { t: end, v: last.v }] : points) : [];
  };
  const has = (points: HistoryPoint[]) => points.some(point => point.v !== null);
  const targets = has(single) ? [carry(single)] : has(low) && has(high) ? [carry(low), carry(high)] : [];
  // A thermostat with less history than the range is drawn from its first reading, so it doesn't sit in a corner.
  return { start: Math.min(current[0]?.t ?? start, end), end, current: carry(current), targets };
}

/** The lowest, highest and time-weighted average of a series, from its first reading to its last. */
export function historyStats(points: HistoryPoint[]): HistoryStats | null {
  const values = points.filter((point): point is { t: number; v: number } => point.v !== null);
  if (!values.length) return null;
  let weighted = 0, span = 0;
  for (let index = 0; index < points.length - 1; index++) {
    const { t, v } = points[index];
    const width = points[index + 1].t - t;
    if (v === null || width <= 0) continue;
    weighted += v * width;
    span += width;
  }
  const plain = values.reduce((total, point) => total + point.v, 0) / values.length;
  return {
    low: Math.min(...values.map(point => point.v)),
    high: Math.max(...values.map(point => point.v)),
    average: span > 0 ? weighted / span : plain,
  };
}

/** The value a series holds at a time: its last reading at or before it. */
export function valueAt(points: HistoryPoint[], t: number) {
  let value: number | null = null;
  for (const point of points) {
    if (point.t > t) break;
    value = point.v;
  }
  return value;
}
