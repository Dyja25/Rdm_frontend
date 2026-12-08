import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import axios from 'axios';
import { rdmRecruitmentApi } from './rdmRecruitmentApi';
vi.mock('axios', () => ({ default: vi.fn() }));

describe('Bestaand talent wijzigen zonder e-mailgegevens weg te laten', () => {
  beforeEach(() => vi.stubGlobal('sessionStorage', { getItem: () => '' }));
  afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });
  const setup = (result = { candidateId: 'C-1' }) => {
    vi.spyOn(rdmRecruitmentApi, 'fetchCandidateById').mockResolvedValue({ candidateId: 'C-1', emailId: 'qa@example.invalid' });
    return vi.mocked(axios).mockReset().mockResolvedValue({ data: result });
  };
  it('behoudt een ongewijzigd e-mailadres in het updateverzoek voor versleutelde opslag', async () => {
    const request = setup();
    await rdmRecruitmentApi.updateCandidate('C-1', { emailId: 'QA@example.invalid', notes: 'Controle' });
    expect(request.mock.calls[0][0].data.emailId).toBe('QA@example.invalid');
    expect(request.mock.calls[0][0].data.notes).toBe('Controle');
  });
  it('stuurt een nieuw adres mee en behandelt een HTTP 200 met duplicate-vlag als fout', async () => {
    const request = setup({ candidateInd: 'true' });
    await expect(rdmRecruitmentApi.updateCandidate('C-1', { emailId: 'other@example.invalid' })).rejects.toThrow('niet opgeslagen');
    expect(request.mock.calls[0][0].data.emailId).toBe('other@example.invalid');
  });
  it('schrijft niets als het bestaande profiel niet geladen kan worden', async () => {
    const request = setup();
    rdmRecruitmentApi.fetchCandidateById.mockResolvedValue(null);
    await expect(rdmRecruitmentApi.updateCandidate('C-1', {})).rejects.toThrow('gecontroleerd');
    expect(request).not.toHaveBeenCalled();
  });
});
