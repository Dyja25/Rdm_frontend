import { describe, expect, it } from "vitest";
import { readSessionToken, readSessionUser } from "./sessionData";

const storage = (value) => ({ getItem: () => value });

describe("safe session reads", () => {
  it.each([null, "{broken", "null", "[]", "true", '"user"'])("rejects malformed user data %s without throwing", (value) => {
    expect(readSessionUser(storage(value))).toEqual({});
  });
  it("retains a valid user object", () => {
    expect(readSessionUser(storage('{"userId":"STW-QA"}'))).toEqual({ userId: "STW-QA" });
  });
  it("reads a raw token without JSON parsing", () => {
    expect(readSessionToken(storage("header.payload.signature"))).toBe("header.payload.signature");
  });
  it.each([null, "", "  ", "null", "undefined"])("rejects an empty token %s", (value) => {
    expect(readSessionToken(storage(value))).toBeNull();
  });
  it("handles inaccessible storage", () => {
    const denied = { getItem: () => { throw new Error("Access denied"); } };
    expect(readSessionToken(denied)).toBeNull();
    expect(readSessionUser(denied)).toEqual({});
  });
});
