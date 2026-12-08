import * as Yup from "yup";
import dayjs from "dayjs";

export const employeeSchema = Yup.object({
  firstName: Yup.string().trim().required("Vul een voornaam in."),
  emailId: Yup.string().trim().email("Vul een geldig e-mailadres in.").required("Vul een e-mailadres in."),
  country: Yup.string().required("Kies een land."),
  currency: Yup.string().required("Kies een valuta."),
  dateOfJoining: Yup.mixed().nullable().test("valid-date", "Kies een geldige datum.", value => !value || dayjs(value).isValid()),
});
