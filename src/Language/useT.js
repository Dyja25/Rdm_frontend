import { useCallback, useContext, useSyncExternalStore } from "react";
import { IntlContext } from "react-intl";
import english from "./stw-en.json";

// Translation helper for the redesigned pages. The Dutch text is the source and
// the key; stw-en.json holds the English version. Missing entries fall back to
// Dutch, so a forgotten translation never shows a raw key.
// Placeholders: t("{n} vacatures", { n: 3 }).
export const translate = (locale, text, values) => {
  const base = locale === "en" ? english[text] ?? text : text;
  if (!values) return base;
  return base.replace(/\{(\w+)\}/g, (match, name) => (name in values ? String(values[name]) : match));
};

// For class components and plain functions, where hooks are not available. The
// language follows the stored user preference (updated when the user switches).
// Language for visitors who are not logged in (login, password recovery). Kept in
// localStorage so it survives a reload; signed-in users use their profile setting.
const GUEST_KEY = "stwGuestLocale";
const guestListeners = new Set();
export const guestLocale = () => {
  try {
    return localStorage.getItem(GUEST_KEY) === "en" ? "en" : "nl";
  } catch {
    return "nl";
  }
};
export const setGuestLocale = (locale) => {
  try { localStorage.setItem(GUEST_KEY, locale === "en" ? "en" : "nl"); } catch { /* storage unavailable */ }
  guestListeners.forEach((listener) => listener());
};
export const useGuestLocale = () => useSyncExternalStore(
  (listener) => { guestListeners.add(listener); return () => guestListeners.delete(listener); },
  guestLocale,
  () => "nl",
);
export const useGuestT = () => {
  const locale = useGuestLocale();
  return useCallback((text, values) => translate(locale, text, values), [locale]);
};

export const currentLocale = () => {
  try {
    const user = JSON.parse(sessionStorage.getItem("userDetails") || "{}");
    if (user.preferedLanguage) return user.preferedLanguage === "English" ? "en" : "nl";
  } catch {
    /* fall through to the guest preference */
  }
  return guestLocale();
};
export const tNow = (text, values) => translate(currentLocale(), text, values);

export default function useT() {
  // Outside an IntlProvider (tests, very early errors) fall back to the stored preference.
  const intl = useContext(IntlContext);
  const locale = intl?.locale || currentLocale();
  return useCallback((text, values) => translate(locale, text, values), [locale]);
}
