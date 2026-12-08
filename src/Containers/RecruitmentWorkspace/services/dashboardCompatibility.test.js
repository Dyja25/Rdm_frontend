import axios from 'axios';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { rdmRecruitmentApi } from './rdmRecruitmentApi';

const originalAdapter = axios.defaults.adapter;
beforeEach(() => { vi.stubGlobal('sessionStorage', { getItem: () => 'test-token' }); });
afterEach(() => { axios.defaults.adapter = originalAdapter; vi.unstubAllGlobals(); });

describe('Dashboardroutes voor Suraj en de oorspronkelijke backend', () => {
  it('leest een lege Suraj-lijst zonder de vervallen route op te vragen', async () => {
    const adapter = vi.fn().mockResolvedValue({ data: [] });
    axios.defaults.adapter = adapter;
    expect(await rdmRecruitmentApi.fetchOpenDashboardRequirements('U-1')).toEqual([]);
    expect(adapter).toHaveBeenCalledTimes(1);
    expect(adapter.mock.calls[0][0].url).toContain('/recruit/dashboard/open/U-1?type=sales');
  });

  it('gebruikt de oude route alleen als de nieuwe route ontbreekt', async () => {
    const adapter = vi.fn().mockRejectedValueOnce({ response: { status: 404 } })
      .mockResolvedValueOnce({ data: [{ recruitmentId: 'R-1', requirementName: 'Testvacature' }] });
    axios.defaults.adapter = adapter;
    expect(await rdmRecruitmentApi.fetchOpenDashboardRequirements('U-1')).toMatchObject([{ recruitmentId: 'R-1' }]);
    expect(adapter.mock.calls[1][0].url).toContain('/recruit/dashboard/open-recruitment/U-1');
  });

  it('behoudt toegangs- en serverfouten zonder een andere route te proberen', async () => {
    const adapter = vi.fn().mockRejectedValue({ response: { status: 403 } });
    axios.defaults.adapter = adapter;
    await expect(rdmRecruitmentApi.fetchOpenDashboardRequirements('U-1')).rejects.toMatchObject({ response: { status: 403 } });
    expect(adapter).toHaveBeenCalledTimes(1);
  });
});
