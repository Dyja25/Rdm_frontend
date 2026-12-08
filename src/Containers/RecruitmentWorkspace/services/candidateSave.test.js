import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import axios from 'axios';
import { rdmRecruitmentApi } from './rdmRecruitmentApi';
vi.mock('axios', () => ({ default: vi.fn() }));

describe('Bevestiging van talentopslag', () => {
  beforeEach(() => vi.stubGlobal('sessionStorage', { getItem: () => 'test-session' }));
  afterEach(() => { vi.clearAllMocks(); vi.unstubAllGlobals(); });
  it('behandelt HTTP 200 met een bestaand e-mailadres als fout', async () => {
    axios.mockResolvedValueOnce({ data: { candidateInd: true, message: 'Duplicate' } });
    await expect(rdmRecruitmentApi.createCandidate({ firstName: 'Test' }, {})).rejects.toThrow('bestaat al');
  });
  it('geeft het bevestigde profiel terug', async () => {
    axios.mockResolvedValueOnce({ data: { candidateId: 'CAND-1', firstName: 'Test' } });
    expect(await rdmRecruitmentApi.createCandidate({ firstName: 'Test' }, {})).toMatchObject({ candidateId: 'CAND-1' });
  });
  it('toont geen succes bij een lege serverbevestiging', async () => {
    axios.mockResolvedValueOnce({ data: null });
    await expect(rdmRecruitmentApi.createCandidate({ firstName: 'Test' }, {})).rejects.toThrow('niet bevestigd');
  });
});
