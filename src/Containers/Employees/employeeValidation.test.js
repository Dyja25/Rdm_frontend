import { describe, expect, it } from "vitest";
import { employeeSchema } from "./employeeValidation";
const valid = { firstName: "QA", emailId: "qa@example.invalid", country: "Netherlands", currency: "EUR", dateOfJoining: null };
describe("Medewerker invoer", () => {
  it("accepteert geldige invoer en een optionele datum", async () => {
    await expect(employeeSchema.validate(valid)).resolves.toMatchObject(valid);
  });
  it.each([{ firstName: " " }, { emailId: "invalid" }, { emailId: "" }, { country: "" }, { currency: "" }, { dateOfJoining: "invalid" }])("weigert ongeldige invoer %j", async change => {
    await expect(employeeSchema.validate({ ...valid, ...change })).rejects.toThrow();
  });
});
