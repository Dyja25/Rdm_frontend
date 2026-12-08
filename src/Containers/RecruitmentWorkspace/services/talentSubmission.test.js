import { describe, expect, it, vi } from 'vitest';
import { linkTalentVerified } from './talentSubmission';

const data = { recruitmentId: 'REQ-1', candidateId: 'CAND-1', opportunityId: 'OPP-1', recruitmentProcessId: 'FLOW-1', stageId: 'INTERVIEW' };
const row = (stageId = 'INTERVIEW') => ({ profileId: 'PROFILE-1', candidateId: 'CAND-1', stageId });
const api = () => ({
  fetchCandidates: vi.fn().mockResolvedValueOnce([]).mockResolvedValue([row()]),
  linkCandidates: vi.fn().mockResolvedValue([]),
  updateStage: vi.fn().mockResolvedValue({}),
});

describe('Talent koppelen via de oorspronkelijke RDM-route', () => {
  it('gebruikt candidateIds en bevestigt de kandidaat én het profiel door teruglezen', async () => {
    const client = api();
    expect(await linkTalentVerified(client, data)).toEqual({ profileId: 'PROFILE-1' });
    expect(client.linkCandidates).toHaveBeenCalledWith({ recruitmentId: 'REQ-1', opportunityId: 'OPP-1', recruitmentProcessId: 'FLOW-1', candidateIds: ['CAND-1'] });
    expect(client.fetchCandidates).toHaveBeenCalledTimes(2);
    expect(client.updateStage).not.toHaveBeenCalled();
  });
  it('meldt geen succes voor een los profiel zonder kandidaat', async () => {
    const client = api(); client.fetchCandidates.mockReset().mockResolvedValueOnce([]).mockResolvedValue([{ profileId: 'ORPHAN', stageId: 'INTERVIEW' }]);
    await expect(linkTalentVerified(client, data)).rejects.toThrow('geen koppeling');
  });
  it('maakt geen tweede voorstel voor een al gekoppeld talent', async () => {
    const client = api(); client.fetchCandidates.mockReset().mockResolvedValue([row()]);
    await expect(linkTalentVerified(client, data)).rejects.toThrow('al gekoppeld');
    expect(client.linkCandidates).not.toHaveBeenCalled();
  });
  it('herstelt de door de backend gekozen startfase naar de expliciete gebruikerskeuze', async () => {
    const client = api(); client.fetchCandidates.mockReset().mockResolvedValueOnce([]).mockResolvedValueOnce([row('SUBMITTED')]).mockResolvedValue([row()]);
    expect(await linkTalentVerified(client, data)).toEqual({ profileId: 'PROFILE-1' });
    expect(client.updateStage).toHaveBeenCalledWith({ recruitmentId: 'REQ-1', opportunityId: 'OPP-1', recruitmentProcessId: 'FLOW-1', stageId: 'INTERVIEW', profileId: 'PROFILE-1' });
  });
  it('behoudt een geslaagde koppeling bij een mislukte fasewijziging', async () => {
    const client = api(); client.fetchCandidates.mockReset().mockResolvedValueOnce([]).mockResolvedValue([row('SUBMITTED')]);
    client.updateStage.mockRejectedValue(new Error('offline'));
    expect(await linkTalentVerified(client, data)).toMatchObject({ profileId: 'PROFILE-1', warning: expect.stringContaining('fase is niet bevestigd') });
    expect(client.linkCandidates).toHaveBeenCalledOnce();
  });
  it('controleert ook na een positieve updaterespons de werkelijk opgeslagen fase', async () => {
    const client = api(); client.fetchCandidates.mockReset().mockResolvedValueOnce([]).mockResolvedValue([row('SUBMITTED')]);
    expect(await linkTalentVerified(client, data)).toHaveProperty('warning');
  });
  it('bevestigt geen fase op een ander profiel van dezelfde kandidaat', async () => {
    const client = api(); client.fetchCandidates.mockReset().mockResolvedValueOnce([]).mockResolvedValueOnce([row('SUBMITTED')]).mockResolvedValue([{ ...row(), profileId: 'OTHER' }]);
    expect(await linkTalentVerified(client, data)).toHaveProperty('warning');
  });
  it('meldt een gedeeltelijke verwerking wanneer de schrijfactie faalt maar de koppeling bestaat', async () => {
    const client = api(); client.linkCandidates.mockRejectedValue(new Error('response failed'));
    expect(await linkTalentVerified(client, data)).toMatchObject({ profileId: 'PROFILE-1', warning: expect.stringContaining('server meldde een fout') });
  });
  it('behoudt een echte schrijffout wanneer geen koppeling is teruggevonden', async () => {
    const client = api(); const failure = new Error('forbidden');
    client.linkCandidates.mockRejectedValue(failure); client.fetchCandidates.mockReset().mockResolvedValue([]);
    await expect(linkTalentVerified(client, data)).rejects.toBe(failure);
  });
  it('herhaalt geen schrijfactie als teruglezen mislukt', async () => {
    const client = api(); client.fetchCandidates.mockReset().mockResolvedValueOnce([]).mockRejectedValue(new Error('offline'));
    await expect(linkTalentVerified(client, data)).rejects.toThrow('niet worden teruggelezen');
    expect(client.linkCandidates).toHaveBeenCalledOnce();
  });
  it('verstuurt geen onvolledig voorstel', async () => {
    const client = api();
    await expect(linkTalentVerified(client, { ...data, stageId: undefined })).rejects.toThrow('verplicht');
    expect(client.linkCandidates).not.toHaveBeenCalled();
    expect(client.fetchCandidates).not.toHaveBeenCalled();
  });
});
