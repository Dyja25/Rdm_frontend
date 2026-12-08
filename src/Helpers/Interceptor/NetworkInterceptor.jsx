import axios from "axios";
import { LOGOUT } from "../../Containers/Auth/AuthTypes";
import { base_url } from "../../Config/Auth";
import { createAuthenticationErrorHandler } from './sessionRecovery';

export const isAuthenticationFailure = (error) => error?.response?.status === 401;

let installedInterceptor;

export const setupInterceptors = (store) => {
  if (installedInterceptor !== undefined) return installedInterceptor;

  // Keep this client separate so checking a failed session cannot recurse through
  // the application's own response interceptor.
  const sessionClient = axios.create();
  const recoverAuthenticationError = createAuthenticationErrorHandler({
    apiBaseUrl: base_url,
    readToken: () => sessionStorage.getItem('token'),
    validateSession: async (token) => {
      try {
        const { data } = await sessionClient.get(`${base_url}/employee/profile`, {
          headers: { Authorization: `Bearer ${token}` }, timeout: 15000,
        });
        return data?.userId && data?.organizationId ? 'valid' : 'unknown';
      } catch (error) {
        return isAuthenticationFailure(error) ? 'expired' : 'unknown';
      }
    },
    onSessionExpired: () => {
      sessionStorage.clear();
      store.dispatch({ type: LOGOUT });
      if (window.location.pathname !== '/login') window.location.assign('/login?reason=session-expired');
    },
  });

  installedInterceptor = axios.interceptors.response.use(
    (response) => response,
    recoverAuthenticationError,
  );
  return installedInterceptor;
};

export default { setupInterceptors };
