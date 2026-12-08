import { describe, expect, it } from 'vitest';
import { buildVoucherUpdate, validateVoucherRows } from './voucherValidation';
const expense = { expenseDate: '2026-11-13', clientName: 'QA', expenseType: 'Travel', expenseTypeId: 'TYPE-1', particular: 'Test', amount: '12.50', currency: 'EUR' };
const mileage = { mileageDate: '2026-11-13', clientName: 'QA', fromLocation: 'A', toLocation: 'B', distances: '12' };
describe('Declaratieregels vóór verzenden valideren', () => {
  it('weigert een lege lijst en valideert ook latere regels', () => {
    expect(validateVoucherRows([], 'expense')).toContain('minimaal');
    expect(validateVoucherRows([expense, { ...expense, particular: '  ' }], 'expense')).toContain('Regel 2');
  });
  it.each(['NaN', 'Infinity', '-1', '0', ''])('weigert ongeldig bedrag %s', amount => {
    expect(validateVoucherRows([{ ...expense, amount }], 'expense')).not.toBe('');
  });
  it('weigert ongeldige datums, lege valuta en niet-numerieke afstanden', () => {
    expect(validateVoucherRows([{ ...expense, expenseDate: 'invalid' }], 'expense')).not.toBe('');
    expect(validateVoucherRows([{ ...expense, currency: '' }], 'expense')).not.toBe('');
    expect(validateVoucherRows([{ ...mileage, distances: 'abc' }], 'mileage')).not.toBe('');
    expect(validateVoucherRows([mileage], 'mileage')).toBe('');
  });
  it('bewaart de echte recordidentiteit en overige bestaande velden bij wijzigen', () => {
    expect(buildVoucherUpdate({ expenseId: 'E-1', documentId: 'D-1' }, [{ ...expense, id: 1 }], 'expense')).toMatchObject({ expenseId: 'E-1', documentId: 'D-1', amount: '12.50', expenseType: 'TYPE-1' });
  });
  it('weigert wijzigen zonder recordidentiteit of met meerdere regels', () => {
    expect(() => buildVoucherUpdate({}, [expense], 'expense')).toThrow('ontbreekt');
    expect(() => buildVoucherUpdate({ expenseId: 'E-1' }, [expense, expense], 'expense')).toThrow('ontbreekt');
  });
  it('weigert een onkostentype zonder backendidentiteit vóór opslaan', () => {
    expect(() => buildVoucherUpdate({ expenseId: 'E-1' }, [{ ...expense, expenseTypeId: '' }], 'expense')).toThrow('declaratietype');
  });
});
