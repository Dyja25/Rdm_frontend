import { describe, expect, it } from 'vitest';
import { canAccessRoute, filterNavigationItems, isAdministrator } from './routeAccess';
describe('Frontend routebeleid', () => {
  it('herkent admin in userType naast een andere role', () => {
    expect(isAdministrator({ role: 'Manager', userType: 'ADMIN' })).toBe(true);
    expect(canAccessRoute('/permissions', { userType: 'ADMIN' })).toBe(true);
  });
  it('beschermt beheerroutes bij direct openen', () => {
    expect(canAccessRoute('/permissions', { department: 'Recruiter', userType: 'EMPLOYEE' })).toBe(false);
    expect(canAccessRoute('/recruitment-workspace/settings', { department: 'Recruiter' })).toBe(false);
  });
  it('houdt klantaccounts buiten de interne werkruimte', () => {
    expect(canAccessRoute('/recruitment-workspace/talent', { department: 'Customer', userType: 'USER' })).toBe(false);
    expect(canAccessRoute('/dashboard', { department: 'Customer', userType: 'USER' })).toBe(true);
  });
});

const recruiter = { department: 'Recruiter', userType: 'EMPLOYEE' };
const customer = { department: 'Customer', userType: 'USER' };
const vendor = { department: 'VENDOR', userType: 'EMPLOYEE' };

describe('Directe URL’s en rolgrenzen', () => {
  it.each(['/Permissions', '/PERMISSIONS/', '/%70ermissions', '/permissions?tab=all', '/categoryTab', '/TEMPLATE', '/library', '/recruitment-workspace/beheer'])('beschermt ook de alternatieve beheer-URL %s', (path) => {
    expect(canAccessRoute(path, recruiter)).toBe(false);
  });
  it.each(['/candidate/CAND-1', '/customer/CUST-1', '/contact/CONTACT-1', '/partner/PARTNER-1', '/opportunity/OPP-1', '/requirement', '/import/account', '/reports', '/planner', '/task', '/leave', '/recruitment-workspace/talent'])('beschermt de oude én nieuwe interne route %s', (path) => {
    expect(canAccessRoute(path, customer)).toBe(false);
    expect(canAccessRoute(path, vendor)).toBe(false);
    expect(canAccessRoute(path, {})).toBe(false);
    expect(canAccessRoute(path, recruiter)).toBe(true);
  });
  it('blokkeert interne toegang ook wanneer het externe accounttype geen afdeling heeft', () => {
    expect(canAccessRoute('/candidate', { userType: 'CUSTOMER' })).toBe(false);
    expect(canAccessRoute('/candidate', { department: 'Sales', userType: 'VENDOR' })).toBe(false);
    expect(canAccessRoute('/candidate', { role: 'Recruiter' })).toBe(false);
  });
  it('normaliseert rollen en afdelingen zonder ruimere rechten te geven', () => {
    expect(canAccessRoute('/candidate', { department: ' recruiter ', userType: ' employee ' })).toBe(true);
    expect(canAccessRoute('/candidate', { department: ' CUSTOMER ', userType: 'employee' })).toBe(false);
    expect(canAccessRoute('/permissions', { userType: ' admin ' })).toBe(true);
    expect(canAccessRoute('/employees', { department: ' management ', userType: 'employee' })).toBe(true);
    expect(canAccessRoute('/employees', { department: 'Management', userType: 'USER' })).toBe(false);
  });
  it('laat alleen de juiste accountgroep de eigen aanvragen openen', () => {
    expect(canAccessRoute('/demand', customer)).toBe(true);
    expect(canAccessRoute('/demand', recruiter)).toBe(false);
    expect(canAccessRoute('/demand', vendor)).toBe(false);
  });
  it.each([null, undefined, '', 'https://example.com/permissions', '//permissions', '/%ZZ'])('weigert ongeldige route %s', (path) => {
    expect(canAccessRoute(path, { userType: 'ADMIN' })).toBe(false);
  });
  it('toont geen lege groepen of verboden links in de navigatie', () => {
    const tree = [{ key: '/dashboard' }, { key: 'work', children: [{ key: '/candidate' }, { key: '/permissions' }] }, { key: '/demand' }];
    expect(filterNavigationItems(tree, customer)).toEqual([{ key: '/dashboard' }, { key: '/demand' }]);
    expect(filterNavigationItems(tree, recruiter)).toEqual([{ key: '/dashboard' }, { key: 'work', children: [{ key: '/candidate' }] }]);
    expect(tree[1].children).toHaveLength(2);
  });
});
