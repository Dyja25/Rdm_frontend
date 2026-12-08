const adminPaths = ['/permissions', '/rules', '/organization', '/category', '/categorytab', '/recruite', '/template', '/library', '/recruitment-workspace/workflows', '/recruitment-workspace/settings', '/recruitment-workspace/skills', '/recruitment-workspace/beheer'];
const internalPaths = ['/recruitment-workspace', '/workflow', '/candidate', '/requirement', '/customer', '/contact', '/partner', '/opportunity', '/import', '/reports', '/planner', '/task', '/event', '/call', '/mileage', '/expense', '/leave', '/holiday'];
const matches = (path, prefix) => path === prefix || path.startsWith(`${prefix}/`);
const normalized = (value) => String(value || '').trim().toLowerCase();
const routePath = (value) => {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//')) return null;
  try {
    return decodeURIComponent(value.split(/[?#]/)[0]).toLowerCase().replace(/\/+$/, '') || '/';
  } catch { return null; }
};
export const isAdministrator = (user = {}) => [user?.role, user?.userType].some((value) => ['admin', 'superadmin', 'super_admin'].includes(normalized(value)));
export const isInternalUser = (user = {}) => {
  const department = normalized(user?.department);
  const type = normalized(user?.userType);
  return isAdministrator(user) || Boolean(department && type !== 'user' && !['vendor', 'customer'].includes(department) && !['vendor', 'customer'].includes(type));
};
export const canAccessRoute = (path, user = {}) => {
  path = routePath(path);
  if (path === null) return false;
  if (['/', '/dashboard', '/profile', '/change-password', '/setting'].includes(path)) return true;
  if (isAdministrator(user)) return true;
  const internal = isInternalUser(user);
  const department = normalized(user?.department);
  if (matches(path, '/employees') || matches(path, '/employee')) return internal && department === 'management';
  if (adminPaths.some((prefix) => matches(path, prefix))) return false;
  if (matches(path, '/publish')) return internal && department !== 'recruiter';
  if (matches(path, '/demand')) return normalized(user?.userType) === 'user' && department === 'customer';
  return internalPaths.some((prefix) => matches(path, prefix)) && internal;
};

export const filterNavigationItems = (items, user) => items.flatMap((item) => {
  if (item.children) {
    const children = filterNavigationItems(item.children, user);
    return children.length ? [{ ...item, children }] : [];
  }
  return canAccessRoute(item.key, user) ? [item] : [];
});
