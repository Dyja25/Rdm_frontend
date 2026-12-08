import { describe, expect, it } from 'vitest';
import { normalizeModalInitialValues } from './dossierFormValues';

describe('dossier form opening', () => {
  it.each(['education', 'employment', 'training', 'bank'])('opens a new %s record when the modal explicitly passes null', (type) => {
    const values = normalizeModalInitialValues(type, null);
    expect(values).toBeTypeOf('object');
    expect(values.id).toBeUndefined();
  });

  it('retains education identifiers and selected values when editing', () => {
    const values = normalizeModalInitialValues('education', { id: 'EDU-1', courseName: 'Testopleiding', educationTypeId: 'TYPE-1', yearOfPassing: '2025' });
    expect(values).toMatchObject({ id: 'EDU-1', courseName: 'Testopleiding', educationTypeId: 'TYPE-1' });
    expect(values.yearOfPassing.format('YYYY')).toBe('2025');
  });

  it('does not reuse a previously edited record for a new form', () => {
    normalizeModalInitialValues('employment', { id: 'EMP-1', companyName: 'Fictieve werkgever' });
    expect(normalizeModalInitialValues('employment', null)).toMatchObject({ companyName: '', startDate: null, endDate: null });
  });
  it('reads a numeric backend year as a calendar year instead of milliseconds', () => {
    expect(normalizeModalInitialValues('education', { yearOfPassing: 2025 }).yearOfPassing.format('YYYY')).toBe('2025');
  });
});
