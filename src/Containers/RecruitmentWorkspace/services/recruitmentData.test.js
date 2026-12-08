import { describe, expect, it } from 'vitest';
import { asBoolean, collectPages, mapConcurrent, submissionState } from './recruitmentData';
describe('Volledige en betrouwbare recruitmentdata', () => {
  it('haalt ook records na de eerste twintig op', async () => {
    const rows = Array.from({ length: 43 }, (_, id) => ({ id }));
    expect(await collectPages(async (page) => rows.slice(page * 20, page * 20 + 20))).toEqual(rows);
  });
  it('meldt een mislukte vervolgpagina', async () => {
    await expect(collectPages(async (page) => { if (page) throw new Error('offline'); return Array.from({ length: 20 }, (_, id) => ({ id })); })).rejects.toThrow('offline');
  });
  it('stopt bij een server die dezelfde volle pagina herhaalt', async () => {
    await expect(collectPages(async () => Array.from({ length: 20 }, (_, id) => ({ id })))).rejects.toThrow('herhaalt');
  });
  it('interpreteert false als false en neemt afwijzing boven selectie', () => {
    expect(asBoolean('false')).toBe(false);
    expect(submissionState({ stageName: 'Selected', rejectInd: 'false' })).toBe('selected');
    expect(submissionState({ stageName: 'Drop', approveInd: true })).toBe('dropped');
  });
  it('bewaart de volgorde bij parallelle aanvragen', async () => {
    expect(await mapConcurrent([1, 2, 3], async (value) => value * 2, 2)).toEqual([2, 4, 6]);
  });
});
