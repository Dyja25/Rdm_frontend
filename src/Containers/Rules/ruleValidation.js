import * as Yup from 'yup';
const number = () => Yup.number().typeError('Vul een geldig getal in').required('Dit veld is verplicht').test('finite', 'Vul een eindig getal in', Number.isFinite).min(0, 'De waarde mag niet negatief zijn');
export const leaveRulesSchema = Yup.object({
  maximumLeaves: number().integer('Gebruik een heel aantal dagen'),
  carryForward: number().max(100, 'Gebruik een percentage van 0 tot 100'),
  maximumCarryForward: number().max(100, 'Gebruik een percentage van 0 tot 100'),
});
export const mileageRulesSchema = Yup.object({ mileageRate: number() });
