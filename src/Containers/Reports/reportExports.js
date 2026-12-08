import jsPDF from "jspdf";
import "jspdf-autotable";
import * as XLSX from "xlsx";
import { normalizeReportData } from './reportData';

export const recruitmentReportColumns = [
  ["Requirement", "requirementName"],
  ["Job Id", "jobOrder"],
  ["Created On", "creationDate"],
  ["Start Date", "avilableDate"],
  ["Sponsor", "sponserName"],
  ["Skill Set", "skillName"],
  ["Submitted", "offered"],
  ["Selected", "closedPosition"],
  ["Onboarded", "onBoardNo"],
];

export const reportRows = (records = []) => normalizeReportData(records).map((record) =>
  Object.fromEntries(recruitmentReportColumns.map(([label, key]) => [label, record?.[key] ?? ""])),
);

const safeBaseName = (name) => String(name || 'rapport').replace(/[^a-z0-9-_]/gi, "-");

export const reportSheet = (records = []) => XLSX.utils.json_to_sheet(reportRows(records), {
  header: recruitmentReportColumns.map(([label]) => label),
});

// CSV readers may execute text starting with formula/control characters.
const csvCell = (value) => typeof value === "string" && /^[\s]*[=+@-]|^[\t\r\n]/.test(value)
  ? `'${value}` : value;

export const reportCsv = (records = []) => {
  const rows = reportRows(records).map((row) => Object.fromEntries(
    Object.entries(row).map(([key, value]) => [key, csvCell(value)]),
  ));
  return XLSX.utils.sheet_to_csv(XLSX.utils.json_to_sheet(rows, {
    header: recruitmentReportColumns.map(([label]) => label),
  }));
};

export const exportReportExcel = (records, name) => {
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, reportSheet(records), "Report");
  XLSX.writeFile(workbook, `${safeBaseName(name)}.xlsx`);
};

export const exportReportCsv = (records, name) => {
  const csv = reportCsv(records);
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${safeBaseName(name)}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

export const exportReportPdf = (records, name) => {
  const pdf = new jsPDF({ orientation: "landscape" });
  pdf.text(name, 14, 14);
  pdf.autoTable({
    startY: 20,
    head: [recruitmentReportColumns.map(([label]) => label)],
    body: reportRows(records).map((record) => recruitmentReportColumns.map(([label]) => record[label])),
  });
  pdf.save(`${safeBaseName(name)}.pdf`);
};
