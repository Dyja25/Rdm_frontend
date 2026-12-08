import { describe, expect, it, vi } from 'vitest';
import { saveCandidateDocumentVerified } from './candidateDocumentSave';
const setup = () => ({ upload: vi.fn().mockResolvedValue('DOC-1'), list: vi.fn().mockResolvedValueOnce([]).mockResolvedValue([{ documentId: 'DOC-1' }]), link: vi.fn().mockResolvedValue('DOC-1') });
const input = () => ({ file: { name: 'fictief.txt', size: 20 }, candidateId: 'CAND-1', values: { documentTitle: ' Fictief document ', documentDescription: 'Test' }, onUploaded: vi.fn() });
describe('verified candidate document save', () => {
  it('uploads, links with the original contract and confirms through the candidate list', async () => {
    const api = setup(); const args = input();
    await expect(saveCandidateDocumentVerified(api, args)).resolves.toBe('DOC-1');
    expect(args.onUploaded).toHaveBeenCalledWith('DOC-1');
    expect(api.link).toHaveBeenCalledWith({ candidateId: 'CAND-1', documentId: 'DOC-1', documentTitle: 'Fictief document', documentName: 'Fictief document', documentDescription: 'Test', documentTypeId: '' });
    expect(api.list).toHaveBeenCalledTimes(2);
  });
  it('does not upload again when retrying a received file', async () => {
    const api = setup();
    await saveCandidateDocumentVerified(api, { ...input(), documentId: 'DOC-1' });
    expect(api.upload).not.toHaveBeenCalled();
  });
  it('does not repeat an already successful link when its response was lost', async () => {
    const api = setup(); api.list = vi.fn().mockResolvedValue([{ documentId: 'DOC-1' }]);
    await saveCandidateDocumentVerified(api, { ...input(), documentId: 'DOC-1' });
    expect(api.link).not.toHaveBeenCalled();
  });
  it('accepts a confirmed link after an error response', async () => {
    const api = setup(); api.link.mockRejectedValue(new Error('response lost'));
    await expect(saveCandidateDocumentVerified(api, input())).resolves.toBe('DOC-1');
  });
  it('keeps the uploaded ID and rejects an unconfirmed link', async () => {
    const api = setup(); api.list = vi.fn().mockResolvedValue([]); const args = input();
    await expect(saveCandidateDocumentVerified(api, args)).rejects.toThrow('koppeling');
    expect(args.onUploaded).toHaveBeenCalledWith('DOC-1');
  });
  it('does not write a duplicate when reconciliation is unavailable', async () => {
    const api = setup(); api.list = vi.fn().mockRejectedValue(new Error('offline'));
    await expect(saveCandidateDocumentVerified(api, { ...input(), documentId: 'DOC-1' })).rejects.toThrow('offline');
    expect(api.link).not.toHaveBeenCalled();
  });
  it('rejects malformed upload responses before linking', async () => {
    const api = setup(); api.upload.mockResolvedValue({ unexpected: 'response' });
    await expect(saveCandidateDocumentVerified(api, input())).rejects.toThrow('niet bevestigd');
    expect(api.link).not.toHaveBeenCalled();
  });
  it('rejects an oversized file before upload', async () => {
    const api = setup();
    await expect(saveCandidateDocumentVerified(api, { ...input(), file: { size: 10 * 1024 * 1024 + 1 } })).rejects.toThrow('10 MB');
    expect(api.upload).not.toHaveBeenCalled();
  });
  it.each([{ candidateId: '' }, { file: null }, { values: { documentTitle: ' ' } }])('rejects incomplete input before upload: %o', async override => {
    const api = setup();
    await expect(saveCandidateDocumentVerified(api, { ...input(), ...override })).rejects.toThrow();
    expect(api.upload).not.toHaveBeenCalled();
  });
});
