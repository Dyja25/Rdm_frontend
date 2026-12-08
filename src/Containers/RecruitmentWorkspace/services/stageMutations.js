import { asBoolean } from './recruitmentData';

export async function saveStageMutationVerified(api, payload, kind) {
  if (!payload?.profileId || !payload?.candidateId || !payload?.recruitmentId) {
    throw new Error('Dit profiel mist een kandidaat- of vacaturekoppeling. Vernieuw de gegevens.');
  }
  if (kind === 'onboarding' && (!payload.onboardDate || !Number.isFinite(Date.parse(payload.onboardDate)))) {
    throw new Error('Kies een geldige onboardingdatum.');
  }
  try { await api.write(payload); }
  catch {
    throw new Error('De server heeft de actie niet bevestigd. De wijziging kan gedeeltelijk verwerkt zijn. Vernieuw het voorstel voordat je opnieuw probeert.');
  }
  let rows;
  try { rows = await api.read(payload.recruitmentId); }
  catch { throw new Error('De actie is verstuurd, maar kon niet worden teruggelezen. Vernieuw het voorstel voordat je opnieuw probeert.'); }
  const row = Array.isArray(rows) && rows.find((item) => String(item.profileId || item.recruitmentProfileId) === String(payload.profileId)
    && String(item.candidateId || item.contactId || '') === String(payload.candidateId));
  const confirmed = row && (kind === 'onboarding'
    ? asBoolean(row.onboardInd)
    : asBoolean(row.approveInd) === asBoolean(payload.approveInd) && asBoolean(row.rejectInd) === asBoolean(payload.rejectInd));
  if (!confirmed) throw new Error('De server bevestigt de gewijzigde status niet. Vernieuw het voorstel voordat je opnieuw probeert.');
  return row;
}
