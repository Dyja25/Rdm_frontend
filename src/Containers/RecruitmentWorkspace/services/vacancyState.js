import { asBoolean } from './recruitmentData';

export const isVacancyClosed = (vacancy = {}) => asBoolean(vacancy?.closeInd) || String(vacancy?.status || '').trim().toLowerCase() === 'closed';
export const canSubmitToVacancy = (vacancy) => Boolean(vacancy?.recruitmentId) && !isVacancyClosed(vacancy);

export function requireVacancyStateConfirmation(result, closed) {
  const expected = closed ? 'requirement closed successfully' : 'requirement opened successfully';
  if (typeof result !== 'string' || result.trim().toLowerCase() !== expected) {
    throw new Error('De server heeft de vacaturestatus niet bevestigd. Vernieuw de vacature voordat je opnieuw probeert.');
  }
  return result;
}
