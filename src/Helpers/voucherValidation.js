import dayjs from 'dayjs';

const text = value => String(value ?? '').trim();
const positive = value => text(value) !== '' && Number.isFinite(Number(value)) && Number(value) > 0;
export function validateVoucherRows(rows, kind) {
  if (!Array.isArray(rows) || !rows.length) return 'Voeg minimaal één regel toe.';
  for (let index = 0; index < rows.length; index += 1) {
    const item = rows[index];
    const date = kind === 'mileage' ? item.mileageDate : item.expenseDate;
    if (!date || !dayjs(date).isValid() || !text(item.clientName)) return `Regel ${index + 1}: vul een geldige datum en medewerker in.`;
    if (kind === 'mileage') {
      if (!text(item.fromLocation) || !text(item.toLocation) || !positive(item.distances)) return `Regel ${index + 1}: vul vertrek, bestemming en een geldige afstand groter dan nul in.`;
    } else if (!text(item.expenseType) || !text(item.particular) || !positive(item.amount) || !text(item.currency)) {
      return `Regel ${index + 1}: vul declaratietype, toelichting, valuta en een geldig bedrag groter dan nul in.`;
    }
  }
  return '';
}

export function buildVoucherUpdate(current, rows, kind) {
  const error = validateVoucherRows(rows, kind);
  if (error) throw new Error(error);
  const key = kind === 'mileage' ? 'mileageId' : 'expenseId';
  if (!current?.[key] || rows.length !== 1) throw new Error('De bestaande declaratieregel ontbreekt. Sluit dit formulier en open de regel opnieuw.');
  const payload = { ...current, ...rows[0], [key]: current[key] };
  if (kind === 'expense') {
    if (!payload.expenseTypeId) throw new Error('Kies een declaratietype voordat je opslaat.');
    // The original PUT endpoint consumes the type ID under expenseType.
    payload.expenseType = payload.expenseTypeId;
  }
  return payload;
}
