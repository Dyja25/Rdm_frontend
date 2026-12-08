// The API returns pages of 20 records without a total count.
export async function collectPages(fetchPage, { pageSize = 20, identity = (row) => row.id, maxPages = 1000 } = {}) {
  const result = [];
  const seen = new Set();
  for (let page = 0; page < maxPages; page += 1) {
    const rows = await fetchPage(page);
    if (!Array.isArray(rows)) throw new Error('De server gaf geen geldige lijst terug.');
    let added = 0;
    for (const row of rows) {
      const key = identity(row);
      if (key === undefined || key === null || key === '') throw new Error('Een record mist een geldige identificatie.');
      if (!seen.has(String(key))) {
        seen.add(String(key)); result.push(row); added += 1;
      }
    }
    if (rows.length < pageSize) return result;
    if (!added) throw new Error('De server herhaalt dezelfde pagina. De lijst kon niet volledig worden geladen.');
  }
  throw new Error('De lijst is te groot om volledig te laden. Neem contact op met de beheerder.');
}

export async function mapConcurrent(items, mapper, concurrency = 6) {
  const result = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (next < items.length) {
      const index = next++;
      result[index] = await mapper(items[index], index);
    }
  }));
  return result;
}

export const asBoolean = (value) => value === true || value === 1 || value === '1' || String(value).trim().toLowerCase() === 'true';

export function submissionState(record = {}) {
  const stage = String(record.stageName || record.stage || record.status || record.recruitmentStatus || record.statusName || record.workflowStatus || '').trim().toLowerCase();
  if (asBoolean(record.rejectInd) || /^(drop|dropped|reject|rejected|afgewezen)$/.test(stage)) return 'dropped';
  if (asBoolean(record.onboardInd) || /onboard/.test(stage)) return 'onboarding';
  if (/^(started|gestart)$/.test(stage)) return 'started';
  if (/interview/.test(stage)) return 'interview';
  if (asBoolean(record.approveInd) || /^(selected|approved|select|geselecteerd)$/.test(stage)) return 'selected';
  if (/submit|screen|review|^new$/.test(stage)) return 'submitted';
  return 'active';
}

export const submissionLabels = { dropped: 'Afgewezen', onboarding: 'Onboarding', started: 'Gestart', interview: 'Interview', selected: 'Geselecteerd', submitted: 'Voorgesteld', active: 'Actief' };
