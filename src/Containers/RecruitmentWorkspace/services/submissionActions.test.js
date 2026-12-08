import { describe, expect, it, vi } from 'vitest';
import { initialSubmissionStage, saveStageNoteVerified, submitTalentWithNote } from './submissionActions';

const vacancy = { recruitmentId: 'REQ-1', workflowId: 'FLOW-1', opportunityId: 'OPP-1' };
const values = { candidateId: 'CAND-1', stageId: 'STAGE-1', note: '  Gesproken  ' };
const mockApi = () => ({ submitTalentToVacancy: vi.fn().mockResolvedValue('PROFILE-NEW'), addStageNote: vi.fn().mockResolvedValue('STAGE-1'), fetchStageNotes: vi.fn().mockResolvedValue([{ note: 'Gesproken' }]) });

describe('Talent voorstellen zonder verkeerde fase of profielkoppeling', () => {
  it('bewaart een waarschuwing over de koppeling en verstuurt dan geen aanvullende notitie', async () => {
    const api = mockApi(); api.submitTalentToVacancy.mockResolvedValue({ profileId: 'PROFILE-NEW', warning: 'Fase niet bevestigd.' });
    expect(await submitTalentWithNote(api, values, vacancy)).toEqual({ profileId: 'PROFILE-NEW', warning: 'Fase niet bevestigd.' });
    expect(api.addStageNote).not.toHaveBeenCalled();
  });
  it('kiest nooit automatisch een afwijzing of selectie als startfase', () => {
    const terminal = [{ stageId: 'DROP', name: 'Drop' }, { stageId: 'YES', name: 'Selected' }];
    expect(initialSubmissionStage(terminal)).toBeUndefined();
    expect(initialSubmissionStage([...terminal, { stageId: 'SCREEN', name: 'Screening' }])).toBe('SCREEN');
  });
  it('koppelt de notitie aan het bevestigde profiel en gebruikt het backendveld note', async () => {
    const api = mockApi();
    expect(await submitTalentWithNote(api, values, vacancy, { userId: 'USER-1' })).toEqual({ profileId: 'PROFILE-NEW' });
    expect(api.submitTalentToVacancy).toHaveBeenCalledWith(expect.objectContaining({ candidateId: 'CAND-1', recruitmentId: 'REQ-1' }));
    expect(api.submitTalentToVacancy.mock.calls[0][0]).not.toHaveProperty('profileId');
    expect(api.addStageNote).toHaveBeenCalledWith(expect.objectContaining({ profileId: 'PROFILE-NEW', note: 'Gesproken', userId: 'USER-1' }));
  });
  it('maakt geen notitie of succesresultaat wanneer het profiel niet bevestigd is', async () => {
    const api = mockApi(); api.submitTalentToVacancy.mockResolvedValue(null);
    expect(await submitTalentWithNote(api, values, vacancy)).toHaveProperty('warning');
    expect(api.addStageNote).not.toHaveBeenCalled();
  });
  it('houdt een geslaagde koppeling bij een mislukte notitie zodat niet opnieuw wordt gekoppeld', async () => {
    const api = mockApi(); api.addStageNote.mockRejectedValue(new Error('offline'));
    expect(await submitTalentWithNote(api, values, vacancy)).toMatchObject({ profileId: 'PROFILE-NEW', warning: expect.any(String) });
    expect(api.submitTalentToVacancy).toHaveBeenCalledTimes(1);
  });
  it('stopt na een mislukte koppeling en verstuurt geen notitie', async () => {
    const api = mockApi(); api.submitTalentToVacancy.mockRejectedValue(new Error('offline'));
    await expect(submitTalentWithNote(api, values, vacancy)).rejects.toThrow('offline');
    expect(api.addStageNote).not.toHaveBeenCalled();
  });
  it('verstuurt geen lege notities', async () => {
    const api = mockApi();
    await submitTalentWithNote(api, { ...values, note: ' ' }, vacancy);
    expect(api.addStageNote).not.toHaveBeenCalled();
  });
  it('meldt een ontbrekende notitietekst ondanks een succesvolle opslagrespons', async () => {
    const api = mockApi(); api.fetchStageNotes.mockResolvedValue([{ profileId: 'PROFILE-NEW', note: null }]);
    await expect(saveStageNoteVerified(api, { profileId: 'PROFILE-NEW', note: 'Gesproken' })).rejects.toThrow('niet aantoonbaar opgeslagen');
  });
  it('behoudt de geslaagde koppeling wanneer de server de notitietekst verliest', async () => {
    const api = mockApi(); api.fetchStageNotes.mockResolvedValue([{ note: null }]);
    expect(await submitTalentWithNote(api, values, vacancy)).toMatchObject({ profileId: 'PROFILE-NEW', warning: expect.stringContaining('notitietekst is niet bevestigd') });
    expect(api.submitTalentToVacancy).toHaveBeenCalledTimes(1);
  });
});
