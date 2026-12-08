import { describe, expect, it } from "vitest";
import { isAuthenticationFailure } from "./NetworkInterceptor";

describe("network authentication failures", () => {
  it("recognizes an expired or invalid session", () => {
    expect(isAuthenticationFailure({ response: { status: 401 } })).toBe(true);
  });

  it("does not crash on an offline network error", () => {
    expect(isAuthenticationFailure(new Error("offline"))).toBe(false);
  });
});
