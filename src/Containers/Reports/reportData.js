export function normalizeReportData(value) {
  const rows = Array.isArray(value) ? value : value?.content || value?.items || value?.data;
  if (!Array.isArray(rows)) throw new Error('De server gaf geen geldige rapportlijst terug.');
  if (rows.some((row) => !row || typeof row !== 'object' || Array.isArray(row))) {
    throw new Error('Het rapport bevat ongeldige regels.');
  }
  return rows;
}
