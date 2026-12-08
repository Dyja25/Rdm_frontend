import { Button, Dropdown } from 'antd';
import { SettingOutlined } from '@ant-design/icons';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { canAccessRoute } from '../../Helpers/Auth/routeAccess';
import { tNow } from "../../Language/useT";
export default function SettingsDropdown() {
  const user = useSelector((state) => state.auth.userDetails || {});
  const routes = [['/organization', 'Organisatie'], ['/rules', 'Regels'], ['/categoryTab', 'Categorieën'], ['/recruitment-workspace/workflows', 'Workflows'], ['/permissions', 'Rechten']];
  const items = routes.filter(([path]) => canAccessRoute(path, user)).map(([path, label]) => ({ key: path, label: <Link to={path}>{label}</Link> }));
  if (!items.length) return null;
  return <Dropdown menu={{ items }} trigger={['click']} placement="bottomRight"><Button type="text" icon={<SettingOutlined />} aria-label={tNow("Beheer openen")} /></Dropdown>;
}
