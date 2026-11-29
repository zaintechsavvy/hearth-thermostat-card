import { describe, expect, it } from "vitest";
import { chartScale, timeTicks } from "../src/history-chart";
import { historyPath, historyRequest, historyStats, parseHistory, valueAt } from "../src/history";

const at = (minutes: number) => Date.parse("2026-01-01T10:00:00Z") + minutes * 60_000;
const row = (minutes: number, s: string, a: Record<string, unknown>) => ({ s, a, lu: at(minutes) / 1000 });

describe("the temperature history", () => {
  it("asks for every state with its attributes", () => {
    expect(historyRequest("climate.hall", "24h", at(0))).toEqual({
      type: "history/history_during_period",
      start_time: new Date(at(-1440)).toISOString(),
      end_time: new Date(at(0)).toISOString(),
      entity_ids: ["climate.hall"],
      minimal_response: false,
      no_attributes: false,
      significant_changes_only: false,
    });
  });

  it("asks the REST API for the same period when the WebSocket fails", () => {
    expect(historyPath("climate.hall", "24h", at(0))).toBe(
      `history/period/${new Date(at(-1440)).toISOString()}?filter_entity_id=climate.hall&end_time=${encodeURIComponent(new Date(at(0)).toISOString())}&significant_changes_only=0`,
    );
  });

  it("reads the room and the setpoint, carried on to the end, with no setpoint while off", () => {
    const history = parseHistory([
      row(-5, "heat", { current_temperature: 20, temperature: 21 }),
      row(10, "heat", { current_temperature: 21, temperature: 21 }),
      row(20, "off", { current_temperature: 21.5, temperature: 21 }),
    ], at(0), at(30));
    expect(history.current).toEqual([{ t: at(0), v: 20 }, { t: at(10), v: 21 }, { t: at(20), v: 21.5 }, { t: at(30), v: 21.5 }]);
    expect(history.targets).toEqual([[{ t: at(0), v: 21 }, { t: at(10), v: 21 }, { t: at(20), v: null }, { t: at(30), v: null }]]);
  });

  it("draws a range thermostat's low and high", () => {
    const history = parseHistory([{ state: "heat_cool", attributes: { current_temperature: 22, target_temp_low: 20, target_temp_high: 24 }, last_updated: new Date(at(0)).toISOString() }], at(0), at(10));
    expect(history.targets.map(points => points[0].v)).toEqual([20, 24]);
  });

  it("keeps where a steady stretch ends, so the line slopes only where it changed", () => {
    const history = parseHistory([0, 1, 2, 3].map(minutes => row(minutes, "heat", { current_temperature: minutes < 3 ? 20 : 22 })), at(0), at(3));
    expect(history.current.map(point => point.t)).toEqual([at(0), at(2), at(3)]);
  });

  it("weighs the average by time", () => {
    const stats = historyStats([{ t: at(0), v: 20 }, { t: at(30), v: 22 }, { t: at(40), v: null }, { t: at(60), v: 22 }]);
    expect(stats).toEqual({ low: 20, high: 22, average: 20.5 });
    expect(historyStats([])).toBeNull();
  });

  it("finds the value held at a time", () => {
    expect(valueAt([{ t: at(0), v: 20 }, { t: at(10), v: 21 }], at(5))).toBe(20);
  });

  it("scales a flat day to at least two degrees in whole steps", () => {
    expect(chartScale([21, 21.5])).toEqual({ low: 20, high: 23, ticks: [20, 21, 22, 23] });
    expect(chartScale([15, 28]).ticks).toEqual([15, 20, 25, 30]);
  });

  it("labels a day every six hours, a short history every hour, and a week each midnight", () => {
    const start = new Date(2026, 0, 1, 9, 30).getTime();
    expect(timeTicks(start, start + 86_400_000).ticks.map(t => new Date(t).getHours())).toEqual([12, 18, 0, 6]);
    expect(timeTicks(start, start + 3 * 3_600_000).ticks.map(t => new Date(t).getHours())).toEqual([10, 11, 12]);
    expect(timeTicks(start, start + 7 * 86_400_000)).toMatchObject({ daily: true, ticks: { length: 7 } });
  });
});
