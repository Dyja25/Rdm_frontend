import { afterEach, describe, expect, it, vi } from "vitest";
import dayjs from "dayjs";

afterEach(() => { vi.useRealTimers(); vi.resetModules(); });

describe("report calendar periods", () => {
  it.each(["2026-09-15T12:00:00", "2026-01-01T12:00:00", "2024-03-01T12:00:00"])("uses complete calendar days at %s", async (now) => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(now));
    const { reportReducer } = await import("./ReportReducer");
    const periods = reportReducer(undefined, { type: "test" }).dateRangeList;
    const today = dayjs(now);
    const expected = [
      [today.startOf("day"), today.endOf("day")],
      [today.subtract(1, "day").startOf("day"), today.subtract(1, "day").endOf("day")],
      [today.subtract(6, "day").startOf("day"), today.endOf("day")],
      [today.subtract(29, "day").startOf("day"), today.endOf("day")],
      [today.startOf("month"), today.endOf("day")],
      [today.subtract(1, "month").startOf("month"), today.subtract(1, "month").endOf("month")],
    ];
    periods.forEach((period, index) => {
      expect(period.startDate).toBe(expected[index][0].toISOString());
      expect(period.endDate).toBe(expected[index][1].toISOString());
    });
  });
});
