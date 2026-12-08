import { submissionState } from './recruitmentData';

export async function saveStageNoteVerified(api, payload) {
  await api.addStageNote(payload);
  const notes = await api.fetchStageNotes(payload.profileId);
  if (!notes.some((item) => String(item.note || item.notes || item.description || '').trim() === payload.note.trim())) {
    throw new Error('De server bevestigt de notitietekst niet. De notitie is niet aantoonbaar opgeslagen; bewaar de tekst en meld dit bij de beheerder.');
  }
}

// A terminal outcome must always be an explicit choice by the recruiter.
export function initialSubmissionStage(stages = []) {
  return stages.find((stage) => stage.stageId && !['selected', 'dropped', 'onboarding', 'started'].includes(
    submissionState({ stageName: stage.name || stage.stageName }),
  ))?.stageId;
}

export async function submitTalentWithNote(api, values, vacancy, context = {}) {
  const response = await api.submitTalentToVacancy({
    recruitmentId: vacancy.recruitmentId,
    jobId: vacancy.jobOrder || vacancy.recruitmentId,
    recruitmentProcessId: vacancy.workflowId || vacancy.recruitmentProcessId,
    opportunityId: vacancy.opportunityId,
    candidateId: values.candidateId,
    stageId: values.stageId,
  });
  const profileId = typeof response === 'string' ? response.trim() : response?.profileId || response?.recruitmentProfileId;
  if (!profileId) return { warning: 'De server heeft geen profiel-ID bevestigd. Controleer de talentenlijst voordat je opnieuw voorstelt.' };
  if (response?.warning) return { profileId, warning: response.warning };
  if (values.note?.trim()) {
    try {
      await saveStageNoteVerified(api, {
        profileId,
        stageId: values.stageId,
        note: values.note.trim(),
        reviewer: context.userName || context.employeeName || context.userId || '',
        userId: context.userId,
        score: 0,
      });
    } catch {
      return { profileId, warning: 'Talent is gekoppeld, maar de notitietekst is niet bevestigd. Bewaar de tekst en meld dit bij de beheerder.' };
    }
  }
  return { profileId };
}
