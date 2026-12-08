import { describe, expect, it } from "vitest";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { setPlannerDate } from "./PlannerAction";
dayjs.extend(customParseFormat);
describe("Datums vanuit de agenda", () => {
  it("bewaart de geselecteerde dag en tijden bij native Date-objecten", () => {
    let action;
    setPlannerDate({ start: new Date(2026, 10, 17, 10, 30), end: new Date(2026, 10, 17, 11, 30) })(value => { action = value; });
    expect(action.payload.startDate.format("YYYY-MM-DD")).toBe("2026-11-17");
    expect(action.payload.startTime.format("HH:mm")).toBe("10:30");
    expect(action.payload.endTime.format("HH:mm")).toBe("11:30");
  });
});
