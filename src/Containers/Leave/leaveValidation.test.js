import { describe, expect, it } from 'vitest';
import { leaveSchema } from './leaveValidation';
const valid = { startDate: '2026-11-13', endDate: '2026-11-13', reason: 'Fictieve test' };
describe('Verlof aanmaken en wijzigen', () => {
  it('staat een aanvraag van één dag toe', async () => expect(await leaveSchema.isValid(valid)).toBe(true));
  it('weigert een einddatum vóór de begindatum', async () => expect(await leaveSchema.isValid({ ...valid, endDate: '2026-11-12' })).toBe(false));
  it.each([{ reason: '   ' }, { startDate: 'invalid' }, { endDate: 'invalid' }, { startDate: null }])('weigert ontbrekende of ongeldige invoer %j', async patch => expect(await leaveSchema.isValid({ ...valid, ...patch })).toBe(false));
});
