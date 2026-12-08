import axios from "axios";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { rdmRecruitmentApi } from "./rdmRecruitmentApi";
const originalAdapter = axios.defaults.adapter;
beforeEach(() => vi.stubGlobal("sessionStorage", { getItem: () => "test-token" }));
afterEach(() => { axios.defaults.adapter = originalAdapter; vi.unstubAllGlobals(); });
describe("Betrouwbare aanwezigheid", () => {
  it("toont een gebruikers-ID niet als een lege urenlijst", async () => {
    axios.defaults.adapter = vi.fn().mockResolvedValue({ data: "EMP-1" });
    await expect(rdmRecruitmentApi.fetchAttendance("EMP-1")).rejects.toThrow("geen aanwezigheidsregistraties");
  });
  it.each([{ rows: [] }, { rows: [{ startDate: "2026-11-17", startTime: "10:00", stopTime: null }] }])("leest een geldige urenlijst", async ({ rows }) => {
    axios.defaults.adapter = vi.fn().mockResolvedValue({ data: rows });
    expect(await rdmRecruitmentApi.fetchAttendance("EMP-1")).toEqual(rows);
  });
});
