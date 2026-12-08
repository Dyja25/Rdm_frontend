import { base_url } from "../../Config/Auth";
import { message } from "antd";

const extractFilename = (header, fallbackName) => {
  const encoded = header?.match(/filename\*=UTF-8''([^;]+)/i)?.[1];
  if (encoded) return decodeURIComponent(encoded.replace(/["']/g, ""));
  return header?.match(/filename="?([^";]+)"?/i)?.[1] || fallbackName;
};

export async function authenticatedDownload(url, fallbackName = "download") {
  if (!isProtectedDownloadUrl(url, base_url)) {
    throw new Error("Downloadadres hoort niet bij de ingestelde RDM API.");
  }
  const token = sessionStorage.getItem("token");
  if (!token) throw new Error("Je sessie is verlopen. Log opnieuw in.");

  const response = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, redirect: "error" });
  if (!response.ok) throw new Error(`Download mislukt (${response.status}).`);

  const blobUrl = URL.createObjectURL(await response.blob());
  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = extractFilename(response.headers.get("content-disposition"), fallbackName);
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(blobUrl);
}

const protectedDownloadPath = /^\/api\/v1\/(document\/[^/]+|(?:excel|csv)\/export\/)/;

export const isProtectedDownloadUrl = (href, origin = base_url) => {
  try {
    const url = new URL(href, origin);
    return url.origin === new URL(origin).origin && protectedDownloadPath.test(url.pathname);
  } catch {
    return false;
  }
};

export const installAuthenticatedDownloadInterceptor = () => {
  const handleClick = async (event) => {
    const anchor = event.target?.closest?.("a[href]");
    if (!anchor || !isProtectedDownloadUrl(anchor.href)) return;

    event.preventDefault();
    try {
      await authenticatedDownload(anchor.href, anchor.getAttribute("download") || "download");
    } catch (error) {
      message.error(error.message);
    }
  };

  document.addEventListener("click", handleClick);
  return () => document.removeEventListener("click", handleClick);
};
