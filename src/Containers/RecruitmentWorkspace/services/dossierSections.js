// Keep available dossier sections visible when an independent read fails.
// Failed sections are explicitly reported instead of silently looking empty.
export async function readDossierSections(sections) {
  const entries = await Promise.all(Object.entries(sections).map(async ([key, section]) => {
    try { return {key, value: await section.load()}; }
    catch { return {key, value: section.fallback, failed: section.label}; }
  }));
  return {data: Object.fromEntries(entries.map(item => [item.key, item.value])), failed: entries.filter(item => item.failed).map(item => item.failed)};
}
