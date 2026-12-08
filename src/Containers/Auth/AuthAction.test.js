import { describe, expect, it } from "vitest";
import { getLoginErrorMessage } from "./AuthAction";

describe("login error messages", () => {
  it("explains an unreachable backend without reading a missing response", () => {
    expect(getLoginErrorMessage(new Error("Network Error"))).toBe(
      "De RDM-server is niet bereikbaar. Controleer of de backend draait en probeer opnieuw.",
    );
  });

  it("translates the existing invalid-credentials response", () => {
    expect(
      getLoginErrorMessage({
        response: { data: "You have entered an invalid username or password " },
      }),
    ).toBe("De combinatie van e-mailadres en wachtwoord is niet geldig.");
  });

  it("uses a structured backend message when one is available", () => {
    expect(
      getLoginErrorMessage({ response: { data: { message: "Account geblokkeerd" } } }),
    ).toBe("Account geblokkeerd");
  });
});
