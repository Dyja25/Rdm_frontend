import { afterEach, describe, expect, it, vi } from 'vitest';
import axios from 'axios';
import { requestPasswordReset, saveRecoveredPassword, validateRecoveryLink } from './passwordRecovery';
describe('Herstellen via bestaande e-maillink', () => {
  afterEach(() => vi.restoreAllMocks());
  it('verstuurt het ingevulde e-mailadres als queryparameter', async () => {
    const request = vi.spyOn(axios, 'get').mockResolvedValue({ data: '' });
    await requestPasswordReset(' test@example.invalid ');
    expect(request).toHaveBeenCalledWith(expect.stringMatching(/\/forgotPassword$/), expect.objectContaining({ params: { email: 'test@example.invalid' } }));
  });
  it('accepteert geen verlopen of ongeldige link', async () => {
    vi.spyOn(axios, 'post').mockResolvedValue({ data: false });
    await expect(validateRecoveryLink({ token: 'invalid' })).rejects.toThrow('ongeldig');
  });
  it('weigert opslaan zonder eerder ontvangen herstelidentiteit', async () => {
    const request = vi.spyOn(axios, 'post');
    await expect(saveRecoveredPassword({}, 'test-password')).rejects.toThrow('herstelmail');
    expect(request).not.toHaveBeenCalled();
  });
  it('meldt een geweigerde opslag als fout', async () => {
    vi.spyOn(axios, 'post').mockResolvedValueOnce({ data: true }).mockResolvedValueOnce({ data: false });
    await expect(saveRecoveredPassword({ employeeId: 'employee', organizationId: 'org', emailId: 'test@example.invalid', token: 'test-token' }, 'test-password')).rejects.toThrow('niet worden opgeslagen');
  });
});
