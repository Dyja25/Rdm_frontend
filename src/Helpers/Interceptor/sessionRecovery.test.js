import { describe, expect, it, vi } from 'vitest';
import { createAuthenticationErrorHandler } from './sessionRecovery';

const base = 'http://localhost:3001/api/v1';
const failure = (path = '/sector', { method = 'get', data = '', token = 'current', url } = {}) => ({
  config: { url: url || `${base}${path}`, method, headers: { Authorization: `Bearer ${token}` } },
  response: { status: 401, data },
});
const fixture = (validity = 'valid') => {
  let token = 'current';
  const validateSession = vi.fn().mockResolvedValue(validity);
  const onSessionExpired = vi.fn(() => { token = null; });
  const handle = createAuthenticationErrorHandler({ apiBaseUrl: base, readToken: () => token, validateSession, onSessionExpired });
  return { handle, validateSession, onSessionExpired, setToken: (next) => { token = next; } };
};

describe('Oorspronkelijke backend: lege lijsten en echte sessiefouten', () => {
  it.each(['/sector', '/department', '/designation', '/document', '/educationType', '/taskType', '/eventType', '/expenseType'])(
    'verwerkt lege %s alleen na bevestiging van de sessie', async (path) => {
      const f = fixture();
      await expect(f.handle(failure(path))).resolves.toMatchObject({ status: 200, data: [] });
      expect(f.validateSession).toHaveBeenCalledWith('current');
      expect(f.onSessionExpired).not.toHaveBeenCalled();
    },
  );
  it('blijft uitloggen bij een werkelijk verlopen sessie', async () => {
    const f = fixture('expired'); const error = failure();
    await expect(f.handle(error)).rejects.toBe(error);
    expect(f.onSessionExpired).toHaveBeenCalledOnce();
  });
  it('handelt een geweigerd profiel direct af zonder opnieuw hetzelfde profiel op te vragen', async () => {
    const f = fixture(); const error = failure('/employee/profile');
    await expect(f.handle(error)).rejects.toBe(error);
    expect(f.validateSession).not.toHaveBeenCalled();
    expect(f.onSessionExpired).toHaveBeenCalledOnce();
  });
  it.each([
    ['/permissions', {}], ['/sector/OTHER-ORG', {}], ['/sector', { method: 'post' }],
    ['/sector', { data: { message: 'Geen toegang' } }],
  ])('verbergt geen geweigerde aanvraag voor %s', async (path, options) => {
    const f = fixture(); const error = failure(path, options);
    await expect(f.handle(error)).rejects.toBe(error);
    expect(f.onSessionExpired).not.toHaveBeenCalled();
  });
  it('bewaart de sessie maar weigert de aanvraag als de profielcontrole niet beschikbaar is', async () => {
    const f = fixture(); const error = failure(); f.validateSession.mockRejectedValue(new Error('offline'));
    await expect(f.handle(error)).rejects.toBe(error);
    expect(f.onSessionExpired).not.toHaveBeenCalled();
  });
  it('wist geen nieuwe sessie wegens een antwoord op een oude aanvraag', async () => {
    const f = fixture('expired'); const error = failure('/sector', { token: 'old' });
    await expect(f.handle(error)).rejects.toBe(error);
    expect(f.validateSession).not.toHaveBeenCalled();
    expect(f.onSessionExpired).not.toHaveBeenCalled();
  });
  it('deelt één profielcontrole tussen gelijktijdig falende keuzelijsten', async () => {
    const f = fixture();
    const results = await Promise.all([f.handle(failure('/sector')), f.handle(failure('/department'))]);
    expect(results.map((result) => result.data)).toEqual([[], []]);
    expect(f.validateSession).toHaveBeenCalledOnce();
  });
  it('negeert een sessiewissel tijdens de profielcontrole', async () => {
    const f = fixture('expired'); const error = failure();
    f.validateSession.mockImplementation(async () => { f.setToken('new'); return 'expired'; });
    await expect(f.handle(error)).rejects.toBe(error);
    expect(f.onSessionExpired).not.toHaveBeenCalled();
  });
  it('verwerkt geen fout van een andere server als een RDM-sessiefout', async () => {
    const f = fixture(); const error = failure('/sector', { url: 'https://elsewhere.example/api/v1/sector' });
    await expect(f.handle(error)).rejects.toBe(error);
    expect(f.validateSession).not.toHaveBeenCalled();
    expect(f.onSessionExpired).not.toHaveBeenCalled();
  });
  it('ondersteunt relatieve Axios-adressen met baseURL', async () => {
    const f = fixture(); const error = failure();
    error.config.url = '/sector'; error.config.baseURL = base;
    await expect(f.handle(error)).resolves.toMatchObject({ data: [] });
  });
  it('verbergt geen fout bij ontbrekende API-configuratie', async () => {
    const error = failure();
    const handle = createAuthenticationErrorHandler({ apiBaseUrl: '' });
    await expect(handle(error)).rejects.toBe(error);
  });
});
