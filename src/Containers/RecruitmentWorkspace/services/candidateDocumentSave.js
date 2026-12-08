// Upload and candidate linking are separate existing backend operations.
// Reconcile before retrying a link, because the server may have saved it even
// when its response was lost. Never upload the same selected file twice.
export async function saveCandidateDocumentVerified(api, { file, documentId, candidateId, values, onUploaded }) {
  if (!candidateId) throw new Error('Het talent ontbreekt. Open het dossier opnieuw.');
  if (!values?.documentTitle?.trim()) throw new Error('Vul een documentnaam in.');
  let id = documentId;
  if (!id) {
    if (!file) throw new Error('Kies een bestand.');
    if (file.size > 10 * 1024 * 1024) throw new Error('Kies een bestand van maximaal 10 MB.');
    id = await api.upload(file);
    if (typeof id !== 'string' || !/^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(id.trim())) throw new Error('De server heeft de bestandsupload niet bevestigd.');
    id = id.trim();
    onUploaded(id);
  }
  const linked = async () => {
    const rows = await api.list(candidateId);
    if (!Array.isArray(rows)) throw new Error('De documentlijst kon niet worden gecontroleerd.');
    return rows.some(row => String(row.documentId || row.id) === String(id));
  };
  if (await linked()) return id;
  let linkError;
  try {
    await api.link({ candidateId, documentId: id, documentTitle: values.documentTitle.trim(), documentName: values.documentTitle.trim(), documentDescription: values.documentDescription || '', documentTypeId: values.documentTypeId || '' });
  } catch (error) { linkError = error; }
  if (await linked()) return id;
  throw linkError || new Error('Het bestand is geüpload, maar de koppeling aan dit talent is nog niet bevestigd. Probeer opnieuw.');
}
