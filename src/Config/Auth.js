// De nieuwe frontend blijft dezelfde RDM-routes gebruiken. Alleen de host is per
// omgeving configureerbaar, zodat lokaal, test en productie niet in broncode
// hoeven te worden vastgelegd.
const configuredOrigin = import.meta.env.VITE_RDM_API_ORIGIN?.trim();
const configuredBaseUrl = import.meta.env.VITE_RDM_API_BASE_URL?.trim();
const configuredAnalyticsUrl = import.meta.env.VITE_RDM_ANALYTICS_URL?.trim();
const apiOrigin = (configuredOrigin || (import.meta.env.DEV ? "http://localhost:3000" : "")).replace(/\/$/, "");

const login_url = apiOrigin;
const base_url = configuredBaseUrl || (apiOrigin ? `${apiOrigin}/api/v1` : "");
// CV parsing and sentiment analysis are provided by a separate service. Never
// silently send those requests to the core RDM API: it does not expose them.
const anyalytic_url = configuredAnalyticsUrl?.replace(/\/$/, "") || "";
const analyticsConfigurationError = !anyalytic_url
  ? "De cv-analyse is niet geconfigureerd. Stel VITE_RDM_ANALYTICS_URL in op de aparte analyticsservice."
  : "";
const configurationError = import.meta.env.PROD && (!login_url || !base_url)
  ? "De RDM API-configuratie ontbreekt. Stel VITE_RDM_API_ORIGIN en VITE_RDM_API_BASE_URL in voor deze omgeving."
  : "";

export { base_url, login_url, anyalytic_url, analyticsConfigurationError, configurationError };
