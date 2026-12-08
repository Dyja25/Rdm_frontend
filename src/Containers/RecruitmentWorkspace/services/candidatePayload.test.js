import { describe, expect, it } from 'vitest';
import { buildCandidatePayload } from './rdmRecruitmentApi';

describe('Kandidaatvelden zonder verzonnen gegevens', () => {
  it('verzint geen geboorte- of beschikbaarheidsdatum', () => {
    const payload = buildCandidatePayload({ firstName: 'QA' });
    expect(payload.dateOfBirth).toBeNull(); expect(payload.availableDate).toBeNull();
  });
  it('bewaart ingevulde datums en false-waarden', () => {
    const payload = buildCandidatePayload({ dateOfBirth: '1990-05-10T12:00:00Z', availableDate: '2026-12-01T12:00:00Z', active: false, share: false });
    expect(payload.dateOfBirth).toBe('1990-05-10T12:00:00.000Z');
    expect(payload.availableDate).toBe('2026-12-01T12:00:00.000Z');
    expect(payload.active).toBe(false); expect(payload.share).toBe(false);
  });
  it('behoudt bestaande aanvullende profielvelden bij wijzigen', () => {
    const payload = buildCandidatePayload({ allowance: 0, dgr: 'DGR', instrument: 'Instrument', interest: 'Interesse' });
    expect(payload).toMatchObject({ allowance: 0, dgr: 'DGR', instrument: 'Instrument', interest: 'Interesse' });
  });
});
