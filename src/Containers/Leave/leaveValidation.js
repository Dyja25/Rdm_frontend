import * as Yup from 'yup';
import dayjs from 'dayjs';
const validDate = value => Boolean(value) && dayjs(value).isValid();
export const leaveSchema = Yup.object({
  startDate: Yup.mixed().required('Vul een begindatum in').test('valid-start', 'Kies een geldige begindatum', validDate),
  endDate: Yup.mixed().required('Vul een einddatum in').test('valid-end', 'Kies een geldige einddatum', validDate)
    .test('after-start', 'De einddatum mag niet vóór de begindatum liggen', function(value) {
      return !validDate(value) || !validDate(this.parent.startDate) || !dayjs(value).isBefore(dayjs(this.parent.startDate), 'day');
    }),
  reason: Yup.string().trim().required('Vul een reden in'),
});
