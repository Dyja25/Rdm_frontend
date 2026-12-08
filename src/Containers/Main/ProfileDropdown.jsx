import { Avatar, Dropdown } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { UserOutlined, SafetyOutlined, LockOutlined, LogoutOutlined, DownOutlined } from "@ant-design/icons";
import { useIntl } from "react-intl";
import { base_url } from "../../Config/Auth";
import { logout } from "../Auth/AuthAction";
import { canAccessRoute } from "../../Helpers/Auth/routeAccess";

export default function ProfileDropdown() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const intl = useIntl();
  const user = useSelector(state => state.auth.userDetails || {});
  const label = (id, defaultMessage) => intl.formatMessage({ id, defaultMessage });
  const items = [
    { key: "/profile", icon: <UserOutlined />, label: label("app.profile", "Profiel") },
    ...(canAccessRoute("/permissions", user) ? [{ key: "/permissions", icon: <SafetyOutlined />, label: label("app.permission", "Rechten") }] : []),
    { key: "/change-password", icon: <LockOutlined />, label: label("app.changepassword", "Wachtwoord wijzigen") },
    { type: "divider" },
    { key: "logout", icon: <LogoutOutlined />, label: label("app.logout", "Uitloggen"), danger: true },
  ];
  return <Dropdown trigger={["click"]} placement="bottomRight" menu={{ items, onClick: ({ key }) => key === "logout" ? dispatch(logout(navigate)) : navigate(key) }}>
    <button type="button" className="rdm-profile-trigger" aria-label="Profielmenu" aria-haspopup="menu">
      <Avatar size={34} src={user.imageId ? `${base_url}/image/${user.imageId}` : undefined} icon={!user.fullName ? <UserOutlined /> : undefined}>{user.fullName?.charAt(0).toUpperCase()}</Avatar>
      <DownOutlined />
    </button>
  </Dropdown>;
}
