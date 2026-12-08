import { afterEach, describe, expect, it, vi } from "vitest";
import { recruitmentReportColumns, reportRows, reportCsv, reportSheet, exportReportCsv } from "./reportExports";

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); vi.useRealTimers(); });

describe("recruitment report exports", () => {
  it("creates and clicks the CSV download before releasing its blob URL", async () => {
    vi.useFakeTimers();
    const link = { click: vi.fn(), remove: vi.fn() };
    const appendChild = vi.fn();
    vi.stubGlobal("document", { createElement: () => link, body: { appendChild } });
    const create = vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:test-csv");
    const revoke = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    exportReportCsv([{ requirementName: "STW-QA Export" }], "requirements-report");
    expect(link.download).toBe("requirements-report.csv");
    expect(link.href).toBe("blob:test-csv");
    expect(appendChild).toHaveBeenCalledWith(link);
    expect(link.click).toHaveBeenCalledOnce();
    expect(await create.mock.calls[0][0].text()).toContain("STW-QA Export");
    expect(revoke).not.toHaveBeenCalled();
    vi.runAllTimers();
    expect(revoke).toHaveBeenCalledWith("blob:test-csv");
  });
  it("keeps headings in empty CSV and Excel exports", () => {
    expect(reportCsv([]).trim()).toBe(recruitmentReportColumns.map(([label]) => label).join(","));
    expect(reportSheet([]).A1.v).toBe("Requirement");
    expect(reportSheet([]).I1.v).toBe("Onboarded");
  });

  it("escapes CSV delimiters and neutralizes formulas without changing numeric totals", () => {
    const csv = reportCsv([{ requirementName: "=1+1", sponserName: "STW-QA, klant", offered: 2 }]);
    expect(csv).toContain("'=1+1");
    expect(csv).toContain('"STW-QA, klant"');
    expect(csv).toContain(",2,");
  });
  it("maps visible recruitment fields to stable export headings", () => {
    const [row] = reportRows([{ requirementName: "STW-QA Engineer", offered: 2 }]);

    expect(Object.keys(row)).toEqual(recruitmentReportColumns.map(([label]) => label));
    expect(row.Requirement).toBe("STW-QA Engineer");
    expect(row.Submitted).toBe(2);
    expect(row.Selected).toBe("");
  });
});
