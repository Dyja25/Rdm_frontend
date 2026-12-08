import { afterEach, describe, expect, it, vi } from 'vitest';
import axios from 'axios';
import DragableUpload from './DragableUpload';
vi.mock('axios', () => ({ default: { post: vi.fn() } }));
vi.mock('antd', () => ({ message: { error: vi.fn() }, Upload: { Dragger: () => null } }));

const uploader = () => {
  const setFieldValue = vi.fn();
  const component = new DragableUpload({ form: { setFieldValue }, field: { name: 'documentId' } });
  component.setState = (state) => { component.state = { ...component.state, ...state }; };
  return { component, setFieldValue };
};
const file = () => new File(['STW-QA test'], 'qa.txt', { type: 'text/plain' });
afterEach(() => { vi.clearAllMocks(); vi.unstubAllGlobals(); });

describe('Betrouwbare documentupload', () => {
  it('leest de huidige sessie bij upload en bewaart alleen een bevestigd document-ID', async () => {
    vi.stubGlobal('sessionStorage', { getItem: () => 'current-token' });
    axios.post.mockResolvedValue({ data: 'DOC-1' });
    const { component, setFieldValue } = uploader();
    const onSuccess = vi.fn();
    await component.handleDocumentUpload({ file: file(), onSuccess, onError: vi.fn() });
    expect(axios.post.mock.calls[0][2].headers.Authorization).toBe('Bearer current-token');
    expect(setFieldValue).toHaveBeenLastCalledWith('documentId', 'DOC-1');
    expect(onSuccess).toHaveBeenCalledOnce();
  });
  it('verwijdert de oude koppeling wanneer een vervangende upload mislukt', async () => {
    vi.stubGlobal('sessionStorage', { getItem: () => 'current-token' });
    axios.post.mockRejectedValue(new Error('offline'));
    const { component, setFieldValue } = uploader();
    const onSuccess = vi.fn(); const onError = vi.fn();
    await component.handleDocumentUpload({ file: file(), onSuccess, onError });
    expect(setFieldValue).toHaveBeenLastCalledWith('documentId', '');
    expect(component.state.uploadSuccess).toBe(false);
    expect(onSuccess).not.toHaveBeenCalled();
    expect(onError).toHaveBeenCalledOnce();
  });
  it('weigert een ontbrekende serverbevestiging', async () => {
    vi.stubGlobal('sessionStorage', { getItem: () => 'current-token' });
    axios.post.mockResolvedValue({ data: null });
    const { component } = uploader(); const onError = vi.fn();
    await component.handleDocumentUpload({ file: file(), onSuccess: vi.fn(), onError });
    expect(component.state.uploadSuccess).toBe(false);
    expect(onError).toHaveBeenCalledOnce();
  });
  it('wist het document-ID als de gebruiker het bestand uit de uploadlijst verwijdert', () => {
    const { component, setFieldValue } = uploader();
    component.handleChange({ fileList: [], file: { status: 'removed' } });
    expect(setFieldValue).toHaveBeenCalledWith('documentId', '');
    expect(component.state.uploadSuccess).toBe(false);
  });
});
