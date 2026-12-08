import { describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { Provider } from 'react-redux';
import { createStore } from 'redux';
import { MemoryRouter } from 'react-router-dom';
import RouteAccess from './FrontendRouteGuard';

describe('Verboden pagina’s worden niet gerenderd', () => {
  it.each([
    ['/Permissions', { department: 'Recruiter', userType: 'EMPLOYEE' }],
    ['/candidate/CAND-1', { department: 'Customer', userType: 'USER' }],
    ['/recruitment-workspace/talent', { department: 'VENDOR', userType: 'EMPLOYEE' }],
    ['/reports', {}],
  ])('blokkeert %s vóór de paginacomponent wordt uitgevoerd', (path, user) => {
    const page = vi.fn(() => <div>Vertrouwelijke pagina</div>);
    const store = createStore(() => ({ auth: { userDetails: user } }));
    const Page = page;
    const html = renderToStaticMarkup(<Provider store={store}><MemoryRouter initialEntries={[path]}><RouteAccess><Page /></RouteAccess></MemoryRouter></Provider>);
    expect(html).toContain('Geen toegang');
    expect(html).not.toContain('Vertrouwelijke pagina');
    expect(page).not.toHaveBeenCalled();
  });
  it('laat een beheerder de toegestane pagina renderen', () => {
    const store = createStore(() => ({ auth: { userDetails: { userType: 'ADMIN' } } }));
    const html = renderToStaticMarkup(<Provider store={store}><MemoryRouter initialEntries={['/permissions']}><RouteAccess><div>Beheerpagina</div></RouteAccess></MemoryRouter></Provider>);
    expect(html).toContain('Beheerpagina');
    expect(html).not.toContain('Geen toegang');
  });
});
