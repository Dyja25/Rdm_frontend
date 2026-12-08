import { describe, expect, it } from 'vitest';
import { canSubmitToVacancy, isVacancyClosed, requireVacancyStateConfirmation } from './vacancyState';

describe('Gesloten vacatures en bevestigde statuswijzigingen', () => {
  it('laat geen nieuw talent voorstellen op gesloten of ontbrekende vacatures', () => {
    expect(canSubmitToVacancy(undefined)).toBe(false);
    expect(canSubmitToVacancy({ recruitmentId: 'REQ-1', closeInd: true })).toBe(false);
    expect(canSubmitToVacancy({ recruitmentId: 'REQ-1', closeInd: 'false' })).toBe(true);
    expect(canSubmitToVacancy({ recruitmentId: 'REQ-1', status: 'Closed' })).toBe(false);
    expect(isVacancyClosed(null)).toBe(false);
  });
  it('accepteert uitsluitend de bevestigde status uit het bestaande servercontract', () => {
    expect(requireVacancyStateConfirmation(' Requirement Closed Successfully', true)).toContain('Closed');
    expect(requireVacancyStateConfirmation('Requirement Opened Successfully', false)).toContain('Opened');
  });
  it.each([null, '', 'Sorry Requirement Not Found', 'Requirement Opened Successfully'])('meldt een niet-bevestigde sluiting als fout: %s', (result) => {
    expect(() => requireVacancyStateConfirmation(result, true)).toThrow('niet bevestigd');
  });
});
