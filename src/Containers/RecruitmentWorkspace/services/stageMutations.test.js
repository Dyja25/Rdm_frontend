import { describe, expect, it, vi } from 'vitest';
import { saveStageMutationVerified } from './stageMutations';
const payload = { profileId: 'PROFILE-1', candidateId: 'CAND-1', recruitmentId: 'REQ-1', approveInd: true, rejectInd: false };
const api = (record = {}) => ({ write: vi.fn().mockResolvedValue(null), read: vi.fn().mockResolvedValue([{ ...payload, ...record }]) });

describe('Statusmutaties bevestigen zonder duplicaten of schijnsucces', () => {
  it('vereist een kandidaat- en profielkoppeling voordat iets wordt verzonden', async () => {
    const client = api();
    await expect(saveStageMutationVerified(client, { ...payload, candidateId: null }, 'status')).rejects.toThrow('koppeling');
    expect(client.write).not.toHaveBeenCalled();
  });
  it('accepteert alleen een teruggelezen selectie en interpreteert string-false correct', async () => {
    expect(await saveStageMutationVerified(api({ approveInd: 'true', rejectInd: 'false' }), payload, 'status')).toHaveProperty('profileId', 'PROFILE-1');
    await expect(saveStageMutationVerified(api({ approveInd: false }), payload, 'status')).rejects.toThrow('bevestigt');
  });
  it('herhaalt een mislukte aanvraag nooit en meldt mogelijke gedeeltelijke verwerking', async () => {
    const client = api(); client.write.mockRejectedValue(new Error('server'));
    await expect(saveStageMutationVerified(client, payload, 'status')).rejects.toThrow('gedeeltelijk');
    expect(client.write).toHaveBeenCalledTimes(1);
    expect(client.read).not.toHaveBeenCalled();
  });
  it('geeft geen succes als na het opslaan teruglezen mislukt', async () => {
    const client = api(); client.read.mockRejectedValue(new Error('offline'));
    await expect(saveStageMutationVerified(client, payload, 'status')).rejects.toThrow('teruggelezen');
  });
  it('accepteert geen status van een ander profiel', async () => {
    await expect(saveStageMutationVerified(api({ profileId: 'OTHER' }), payload, 'status')).rejects.toThrow('bevestigt');
  });
  it('weigert een ongeldige onboardingdatum vóór de aanvraag', async () => {
    const client = api();
    await expect(saveStageMutationVerified(client, { ...payload, onboardDate: 'invalid' }, 'onboarding')).rejects.toThrow('datum');
    expect(client.write).not.toHaveBeenCalled();
  });
  it('vereist de teruggelezen onboardingstatus', async () => {
    const values = { ...payload, onboardDate: '2026-11-13T12:00:00Z', onboardInd: true };
    expect(await saveStageMutationVerified(api({ onboardInd: true }), values, 'onboarding')).toHaveProperty('onboardInd', true);
    await expect(saveStageMutationVerified(api({ onboardInd: false }), values, 'onboarding')).rejects.toThrow('bevestigt');
  });
});
