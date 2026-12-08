const candidateIdOf = (row) => row.candidateId || row.contactId;
const profileIdOf = (row) => row.profileId || row.recruitmentProfileId;
const findCandidate = (rows, candidateId) => rows.find((row) => String(candidateIdOf(row) || '') === String(candidateId));

export async function linkTalentVerified(api, data) {
  if (['candidateId', 'recruitmentId', 'recruitmentProcessId', 'opportunityId', 'stageId'].some((key) => !data[key])) {
    throw new Error('Talent, vacature, opportunity, workflow en fase zijn verplicht voor een voorstel.');
  }
  const before = await api.fetchCandidates(data.recruitmentId);
  if (findCandidate(before, data.candidateId)) {
    throw new Error('Dit talent is al gekoppeld aan de vacature. Open het bestaande voorstel om de fase te wijzigen.');
  }

  let writeError;
  try {
    // This existing route creates both the profile and its candidate link.
    await api.linkCandidates({
      recruitmentId: data.recruitmentId,
      opportunityId: data.opportunityId,
      recruitmentProcessId: data.recruitmentProcessId,
      candidateIds: [data.candidateId],
    });
  } catch (error) { writeError = error; }

  let linked;
  try { linked = findCandidate(await api.fetchCandidates(data.recruitmentId), data.candidateId); }
  catch { throw new Error('Het voorstel is verstuurd, maar kon niet worden teruggelezen. Vernieuw de vacature voordat je opnieuw probeert.'); }
  const profileId = linked && profileIdOf(linked);
  if (!profileId) {
    if (writeError) throw writeError;
    throw new Error('De server bevestigt geen koppeling met dit talent. Vernieuw de vacature voordat je opnieuw probeert.');
  }

  // The original backend initially chooses its own second workflow stage.
  // Apply the user's explicit stage through the existing stage-update route.
  if (String(linked.stageId || '') !== String(data.stageId)) {
    try {
      await api.updateStage({
        profileId, stageId: data.stageId, recruitmentId: data.recruitmentId,
        recruitmentProcessId: data.recruitmentProcessId, opportunityId: data.opportunityId,
      });
      const confirmed = findCandidate(await api.fetchCandidates(data.recruitmentId), data.candidateId);
      if (!confirmed || String(profileIdOf(confirmed)) !== String(profileId) || String(confirmed.stageId) !== String(data.stageId)) {
        throw new Error('Fase niet bevestigd.');
      }
    } catch {
      return { profileId, warning: 'Talent is gekoppeld, maar de gekozen fase is niet bevestigd. Vernieuw de vacature en wijzig de fase bij het bestaande voorstel; stel het talent niet opnieuw voor.' };
    }
  }
  return writeError
    ? { profileId, warning: 'De koppeling is teruggelezen, maar de server meldde een fout. Controleer het bestaande voorstel voordat je verdergaat.' }
    : { profileId };
}
