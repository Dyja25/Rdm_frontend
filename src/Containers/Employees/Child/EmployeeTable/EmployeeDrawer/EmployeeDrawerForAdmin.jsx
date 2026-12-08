import { Avatar, Button, Descriptions, Drawer, Tag } from "antd";
import { UserOutlined, SafetyOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { canAccessRoute } from "../../../../../Helpers/Auth/routeAccess";
import useT from "../../../../../Language/useT";

export default function EmployeeDrawerForAdmin({ employee = {}, employeeDrawerVisibleForAdmin, handleEmployeeDrawerForAdmin }) {
  const t = useT();
  const current = useSelector(state => state.auth.userDetails || {});
  const name = employee.fullName || [employee.firstName, employee.lastName].filter(Boolean).join(" ") || t("Medewerker");
  return <Drawer className="rdm-employee-admin-drawer" title={t("Beheeroverzicht")} open={employeeDrawerVisibleForAdmin} onClose={() => handleEmployeeDrawerForAdmin(false)} width={520}>
    <div className="rdm-admin-employee-identity"><Avatar size={56} icon={<UserOutlined />} /><div><h2>{name}</h2><Tag color="blue">{employee.role || "—"}</Tag></div></div>
    <section className="rdm-admin-employee-card"><h3>{t("Accountgegevens")}</h3>
      <Descriptions column={1} layout="vertical" items={[
        { key: "email", label: t("E-mail"), children: employee.emailId || employee.email || "—" },
        { key: "phone", label: t("Mobiel"), children: employee.mobileNo || "—" },
        { key: "department", label: t("Afdeling"), children: employee.department || employee.departmentName || "—" },
        { key: "designation", label: t("Functie"), children: employee.designation || "—" },
        { key: "id", label: t("Personeelsnummer"), children: employee.employeeId || "—" },
      ]} />
    </section>
    {canAccessRoute("/permissions", current) && <section className="rdm-admin-employee-card"><h3>{t("Rechten beheren")}</h3><p>{t("Bekijk de beschikbare rollen en toegangsinstellingen voor je organisatie.")}</p><Link to="/permissions" onClick={() => handleEmployeeDrawerForAdmin(false)}><Button icon={<SafetyOutlined />}>{t("Rechten openen")}</Button></Link></section>}
  </Drawer>;
}
