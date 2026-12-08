import { afterEach, describe, expect, it, vi } from "vitest";
import { authenticatedDownload, isProtectedDownloadUrl } from "./authenticatedDownload";

vi.mock("../../Config/Auth", () => ({ base_url: "http://localhost:3000/api/v1" }));
vi.mock("antd", () => ({ message: { error: vi.fn() } }));
afterEach(() => vi.unstubAllGlobals());

describe("protected download recognition", () => {
  it.each([
    "http://localhost:3000/api/v1/document/DOC1",
    "/api/v1/excel/export/user/U1",
    "/api/v1/csv/export/user/contact/U1",
  ])("routes %s through the authenticated downloader", (url) => {
    expect(isProtectedDownloadUrl(url, "http://localhost:3000/api/v1")).toBe(true);
  });

  it("leaves ordinary navigation untouched", () => {
    expect(isProtectedDownloadUrl("/candidate/C1", "http://localhost:5173")).toBe(false);
  });

  it.each([
    "https://external.invalid/api/v1/document/DOC1",
    "http://localhost:5173/api/v1/document/DOC1",
    "https://localhost:3000/api/v1/document/DOC1",
  ])("rejects a different API origin: %s", async (url) => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    expect(isProtectedDownloadUrl(url)).toBe(false);
    await expect(authenticatedDownload(url)).rejects.toThrow("ingestelde RDM API");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("refuses downloads without a session", async () => {
    vi.stubGlobal("sessionStorage", { getItem: () => null });
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await expect(authenticatedDownload("http://localhost:3000/api/v1/document/DOC1")).rejects.toThrow("Log opnieuw in");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("authenticates API requests but refuses redirects", async () => {
    vi.stubGlobal("sessionStorage", { getItem: () => "test-session" });
    const fetchMock = vi.fn().mockResolvedValue({ ok: false, status: 403 });
    vi.stubGlobal("fetch", fetchMock);
    const url = "http://localhost:3000/api/v1/document/DOC1";
    await expect(authenticatedDownload(url)).rejects.toThrow("403");
    expect(fetchMock).toHaveBeenCalledWith(url, {
      headers: { Authorization: "Bearer test-session" }, redirect: "error",
    });
  });
});
