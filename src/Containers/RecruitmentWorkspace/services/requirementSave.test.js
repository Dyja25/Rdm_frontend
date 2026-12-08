import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import axios from 'axios';
import { rdmRecruitmentApi } from './rdmRecruitmentApi';
vi.mock('axios', () => ({ default: vi.fn() }));
describe('Bevestiging van vacatureopslag', () => {
  beforeEach(() => vi.stubGlobal('sessionStorage', { getItem: () => 'test-session' }));
  afterEach(() => { vi.clearAllMocks(); vi.unstubAllGlobals(); });
  it('meldt een dubbel Job ID ook wanneer de server HTTP 200 retourneert', async () => {
    axios.mockResolvedValueOnce({ data: { jobOrderInd: true } });
    await expect(rdmRecruitmentApi.createRequirement({ requirementName: 'Test', jobOrder: 'REQ-1' }, {})).rejects.toThrow('bestaat al');
  });
  it('accepteert het bevestigde recruitment-ID', async () => {
    axios.mockResolvedValueOnce({ data: 'REQ-ID' });
    expect(await rdmRecruitmentApi.createRequirement({ requirementName: 'Test' }, {})).toBe('REQ-ID');
  });
  it('toont geen succes bij een lege bevestiging', async () => {
    axios.mockResolvedValueOnce({ data: null });
    await expect(rdmRecruitmentApi.createRequirement({ requirementName: 'Test' }, {})).rejects.toThrow('niet bevestigd');
  });
});
