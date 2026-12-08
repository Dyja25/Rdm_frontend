import 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { IntlProvider } from 'react-intl';
import { describe, expect, it, vi } from 'vitest';
vi.mock('react-draft-wysiwyg', () => ({Editor: () => <div data-testid="signature-editor" />}));
vi.mock('../../../../Auth/AuthAction', () => ({getPersonalSignatureByUserId: vi.fn(), addPersonalSignatureByUserId: vi.fn()}));
vi.mock('../../../../../Components/UI/Layout', () => ({MainWrapper: ({children}) => <div>{children}</div>, FlexContainer: ({children}) => <div>{children}</div>}));
vi.mock('../../../../../Components/UI/Antd', () => ({StyledPopconfirm: ({children}) => <div>{children}</div>}));
vi.mock('antd', () => ({Button: ({children,disabled}) => <button disabled={disabled}>{children}</button>, Alert: ({message}) => <div role="alert">{message}</div>, Spin: () => <div role="progressbar" />}));
import { PersonalView } from './Signature';

const render = props => renderToStaticMarkup(<IntlProvider locale="en"><PersonalView {...props} /></IntlProvider>);
describe('signature tab regression', () => {
  it.each([{}, [], null, {signature:'<p>Voorbeeld</p>'}])('opens the editor for a loaded or empty response instead of hiding it', personalSignatureData => {
    expect(render({personalSignatureData})).toContain('signature-editor');
  });
  it('shows a load failure instead of an editable empty signature', () => {
    const html = render({fetchingPersonalSignatureError:true});
    expect(html).toContain('role="alert"');
    expect(html).not.toContain('signature-editor');
  });
  it('keeps the editor visible with a save failure', () => {
    const html = render({addingPersonalSignatureError:true});
    expect(html).toContain('signature-editor');
    expect(html).toContain('Opslaan van de handtekening is niet gelukt');
  });
});
