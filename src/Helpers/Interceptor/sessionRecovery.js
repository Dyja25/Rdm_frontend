// The original RDM controllers return an empty 401 for these empty lists.
// Accept that legacy response only after independently confirming the session.
const legacyEmptyLists = new Set([
  '/sector', '/designation', '/department', '/document', '/educationType', '/taskType', '/eventType', '/expenseType',
]);

export function createAuthenticationErrorHandler({ apiBaseUrl, readToken, validateSession, onSessionExpired }) {
  let api;
  try { api = new URL(apiBaseUrl); }
  catch { return async (error) => { throw error; }; }
  const profilePath = `${api.pathname.replace(/\/$/, '')}/employee/profile`;
  const validations = new Map();

  return async (error) => {
    if (error?.response?.status !== 401) throw error;
    const config = error.config || error.response.config || {};
    const authorization = config.headers?.get?.('Authorization') || config.headers?.Authorization || config.headers?.authorization;
    const token = /^Bearer\s+(.+)$/i.exec(authorization || '')?.[1];
    if (!token || token !== readToken()) throw error;

    let requestUrl;
    try {
      const address = config.baseURL && !/^[a-z][a-z\d+.-]*:\/\//i.test(config.url || '')
        ? `${config.baseURL.replace(/\/$/, '')}/${String(config.url).replace(/^\/+/, '')}` : config.url;
      requestUrl = new URL(address, `${api.href.replace(/\/$/, '')}/`);
    }
    catch { throw error; }
    if (requestUrl.origin !== api.origin || !requestUrl.pathname.startsWith(`${api.pathname.replace(/\/$/, '')}/`)) throw error;

    let validity = 'expired';
    if (requestUrl.pathname !== profilePath) {
      if (!validations.has(token)) {
        validations.set(token, Promise.resolve().then(() => validateSession(token)).catch(() => 'unknown')
          .finally(() => validations.delete(token)));
      }
      validity = await validations.get(token);
    }
    // A response from an old login must not clear or populate a new session.
    if (token !== readToken()) throw error;
    if (validity === 'expired') {
      onSessionExpired();
      throw error;
    }

    const relativePath = requestUrl.pathname.slice(api.pathname.replace(/\/$/, '').length);
    const data = error.response.data;
    const emptyBody = data == null || data === '' || (Array.isArray(data) && data.length === 0);
    if (validity === 'valid' && String(config.method || 'get').toLowerCase() === 'get'
        && legacyEmptyLists.has(relativePath) && emptyBody) {
      return { ...error.response, config, status: 200, statusText: 'OK', data: [] };
    }
    throw error;
  };
}
