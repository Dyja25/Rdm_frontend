import { describe, expect, it } from "vitest";
import { normalizeExternalUrl } from "./externalUrl";

describe("normalizeExternalUrl", () => {
  it("preserves existing http and https URLs", () => {
    expect(normalizeExternalUrl("http://localhost")).toBe("http://localhost/");
    expect(normalizeExternalUrl("https://selectiontowork.com/path")).toBe(
      "https://selectiontowork.com/path",
    );
  });

  it("adds https to a hostname without a protocol", () => {
    expect(normalizeExternalUrl("selectiontowork.com")).toBe("https://selectiontowork.com/");
  });

  it("rejects empty, invalid and non-web protocols", () => {
    expect(normalizeExternalUrl(" ")).toBeNull();
    expect(normalizeExternalUrl("not a url")).toBeNull();
    expect(normalizeExternalUrl("javascript:alert(1)")).toBeNull();
  });
});
