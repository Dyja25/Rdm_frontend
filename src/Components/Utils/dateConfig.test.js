import { describe, expect, it } from 'vitest';
import dayjs from './dateConfig';
describe('Datumfuncties voor planner en formulieren', () => {
  it('ondersteunt de vergelijkingen die planner en taakformulieren gebruiken', () => {
    expect(dayjs('2026-09-30').isBetween(dayjs('2026-09-29'), dayjs('2026-10-01'))).toBe(true);
    expect(dayjs('2026-09-30').isSameOrBefore(dayjs('2026-09-30'))).toBe(true);
  });
  it('ondersteunt UTC en leesbare Nederlandse datums', () => {
    expect(dayjs.utc('2026-09-30').isValid()).toBe(true);
    expect(dayjs('2026-09-30').locale('nl').format('ll')).toContain('2026');
    expect(dayjs('2026-09-30').locale('nl').format('ll')).not.toBe('ll');
  });
});
