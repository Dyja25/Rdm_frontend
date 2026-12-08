import axios from 'axios';
import { base_url } from '../../Config/Auth';
export const requestPasswordReset = (email) => axios.get(`${base_url}/forgotPassword`, { params: { email: email.trim() }, timeout: 15000 });
export const validateRecoveryLink = async (identity) => {
  const response = await axios.post(`${base_url}/emailValidation`, identity, { timeout: 15000 });
  if (response.data !== true) throw new Error('Deze link is ongeldig of verlopen.');
  return identity;
};
export const saveRecoveredPassword = async (identity, password) => {
  if (!identity?.employeeId || !identity?.organizationId || !identity?.emailId || !identity?.token) throw new Error('Open eerst de link uit je herstelmail.');
  await validateRecoveryLink(identity);
  const response = await axios.post(`${base_url}/setPassword`, { employeeId: identity.employeeId, organizationId: identity.organizationId, emailId: identity.emailId, password }, { timeout: 15000 });
  if (response.data !== true) throw new Error('Het wachtwoord kon niet worden opgeslagen. Vraag een nieuwe link aan.');
};
