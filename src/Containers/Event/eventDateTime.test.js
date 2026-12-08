import { describe, expect, it } from "vitest";
import dayjs from "dayjs";
import { combineEventDateAndTime, activityEditValues } from "./eventDateTime";

describe("combineEventDateAndTime", () => {
  it("combineert de gekozen dag en tijd zonder een timezone-label te parsen", () => {
    const result = combineEventDateAndTime(dayjs("2026-09-14"), dayjs("2026-09-14T14:30:00"));

    expect(dayjs(result).isValid()).toBe(true);
    expect(dayjs(result).format("YYYY-MM-DD HH:mm")).toBe("2026-09-14 14:30");
  });

  it("weigert ongeldige datum- of tijdwaarden", () => {
    expect(combineEventDateAndTime("ongeldig", dayjs())).toBeNull();
    expect(combineEventDateAndTime(dayjs(), "ongeldig")).toBeNull();
  });
});

describe("Gekozen tijdzone", () => {
  it("verwerkt Etc/UTC en Europese zomer- en wintertijd", () => {
    const time = dayjs("2026-01-01T14:30:00");
    expect(combineEventDateAndTime("2026-11-19", time, "Etc/UTC")).toBe("2026-11-19T14:30:00.000Z");
    expect(combineEventDateAndTime("2026-11-19", time, "Europe/Amsterdam")).toBe("2026-11-19T13:30:00.000Z");
    expect(combineEventDateAndTime("2026-07-19", time, "Europe/Amsterdam")).toBe("2026-07-19T12:30:00.000Z");
  });
  it("ondersteunt oudere GMT-labels met een datumovergang", () => {
    expect(combineEventDateAndTime("2026-11-19", dayjs("2026-01-01T01:00"), "(GMT+05:30) India")).toBe("2026-11-18T19:30:00.000Z");
  });
  it("weigert ontbrekende tijden en ongeldige tijdzones", () => {
    expect(combineEventDateAndTime("2026-11-19", null, "Etc/UTC")).toBeNull();
    expect(combineEventDateAndTime("2026-11-19", dayjs(), "unknown")).toBeNull();
    expect(combineEventDateAndTime("2026-03-29", dayjs("2026-01-01T02:30"), "Europe/Amsterdam")).toBeNull();
  });
});


it("verschuift een bestaande afspraak niet bij openen en opnieuw opslaan", () => {
  for (const timeZone of ["Etc/UTC", "Europe/Amsterdam", "(GMT+05:30) India"]) {
    const record = { startDate: "2026-11-19T15:00:00.000Z", endDate: "2026-11-19T15:30:00.000Z", timeZone };
    const values = activityEditValues(record);
    expect(combineEventDateAndTime(values.startDate, values.startTime, timeZone)).toBe(record.startDate);
    expect(combineEventDateAndTime(values.endDate, values.endTime, timeZone)).toBe(record.endDate);
  }
});
