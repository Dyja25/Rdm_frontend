import { filterNavigationItems } from '../../Helpers/Auth/routeAccess';
import { useMemo } from "react";
import { connect } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { Menu } from "antd";
import PropTypes from "prop-types";
import { useIntl } from "react-intl";
import {
  ApartmentOutlined,
  AppstoreOutlined,
  BankOutlined,
  BarChartOutlined,
  BookOutlined,
  BranchesOutlined,
  CalendarOutlined,
  CarOutlined,
  CarryOutOutlined,
  CloudUploadOutlined,
  ContactsOutlined,
  DollarOutlined,
  FileDoneOutlined,
  FieldTimeOutlined,
  FolderOpenOutlined,
  GlobalOutlined,
  GiftOutlined,
  PhoneOutlined,
  SafetyCertificateOutlined,
  SettingOutlined,
  ShopOutlined,
  SolutionOutlined,
  TagsOutlined,
  TeamOutlined,
  UnorderedListOutlined,
  UserOutlined,
} from "@ant-design/icons";

// Domain colours from the SelectionToWork logo: blue = vacancies, green = talent,
// orange = workflow. Other items stay neutral so the accents keep their meaning.
const DOMAIN = { "/recruitment-workspace/vacatures": "blue", "/recruitment-workspace/talent": "green", "/recruitment-workspace/workflow-board": "orange" };

const EXACT_ALIASES = {
  "/recruitment-workspace": "/dashboard",
  "/recruitment-workspace/dashboard": "/dashboard",
  "/workflow": "/dashboard",
  "/recruitment-workspace/relaties": "/recruitment-workspace/customers",
  "/recruitment-workspace/beheer": "/recruitment-workspace/settings",
};

const activeRouteFor = (pathname) => {
  if (EXACT_ALIASES[pathname]) return EXACT_ALIASES[pathname];
  const aliases = {
    "/recruitment-workspace/pipeline": "/recruitment-workspace/workflow-board",
    "/recruitment-workspace/workflow": "/recruitment-workspace/workflow-board",
    "/candidate": "/recruitment-workspace/talent",
    "/customer": "/recruitment-workspace/customers",
    "/contact": "/recruitment-workspace/contacts",
    "/opportunity": "/recruitment-workspace/opportunities",
    "/partner": "/recruitment-workspace/vendors",
    "/employee": "/employees",
  };
  const prefixes = [
    "/recruitment-workspace/vacatures",
    "/recruitment-workspace/talent",
    "/recruitment-workspace/customers",
    "/recruitment-workspace/contacts",
    "/recruitment-workspace/opportunities",
    "/recruitment-workspace/vendors",
    "/recruitment-workspace/commission",
    "/recruitment-workspace/attendance",
    "/recruitment-workspace/jobboards",
    ...Object.keys(aliases),
  ];
  const match = prefixes.find((path) => pathname === path || pathname.startsWith(`${path}/`));
  if (!match) return pathname;
  return aliases[match] || match;
};

function UnifiedNavMenu({ user = {}, collapsed }) {
  const location = useLocation();
  const intl = useIntl();

  const items = useMemo(() => {
    const t = (id, fallback) => intl.formatMessage({ id, defaultMessage: fallback });
    const link = (key, id, fallback, icon) => ({
      key,
      icon,
      label: (
        <Link to={key} className="stw-nav-link">
          {DOMAIN[key] && <span className={`stw-nav-dot stw-dot-${DOMAIN[key]}`} aria-hidden="true" />}
          <span>{t(id, fallback)}</span>
        </Link>
      ),
    });
    const group = (key, id, fallback, children) => ({ key, type: "group", label: t(id, fallback), children });

    return filterNavigationItems([
      group("g-work", "nav.group.work", "Werk", [
        link("/dashboard", "nav.dashboard", "Dashboard", <AppstoreOutlined />),
        link("/recruitment-workspace/vacatures", "nav.vacancies", "Vacatures", <UnorderedListOutlined />),
        link("/recruitment-workspace/talent", "nav.talent", "Talent", <TeamOutlined />),
        link("/recruitment-workspace/workflow-board", "nav.workflow", "Workflowboard", <ApartmentOutlined />),
        link("/planner", "nav.planner", "Planner", <CalendarOutlined />),
        link("/task", "nav.tasks", "Taken", <FileDoneOutlined />),
        link("/reports", "nav.reports", "Rapporten", <BarChartOutlined />),
      ]),
      group("g-relations", "nav.group.relations", "Relaties", [
        link("/recruitment-workspace/customers", "nav.customers", "Klanten", <BankOutlined />),
        link("/recruitment-workspace/contacts", "nav.contacts", "Contactpersonen", <ContactsOutlined />),
        link("/recruitment-workspace/opportunities", "nav.opportunities", "Opportunities", <SolutionOutlined />),
        link("/recruitment-workspace/vendors", "nav.vendors", "Vendors", <ShopOutlined />),
        link("/recruitment-workspace/commission", "nav.commission", "Commissie", <DollarOutlined />),
      ]),
      group("g-communication", "nav.group.communication", "Communicatie", [
        link("/call", "nav.calls", "Gesprekken", <PhoneOutlined />),
        link("/event", "nav.events", "Afspraken", <CarryOutOutlined />),
        link("/library", "nav.library", "Bibliotheek", <FolderOpenOutlined />),
        link("/template", "nav.templates", "Templates", <BookOutlined />),
        link("/publish", "nav.publish", "Publiceren", <CloudUploadOutlined />),
        link("/recruitment-workspace/jobboards", "nav.jobboards", "Jobboards", <GlobalOutlined />),
      ]),
      group("g-organisation", "nav.group.organisation", "Organisatie", [
        link("/employees", "nav.employees", "Medewerkers", <UserOutlined />),
        link("/leave", "nav.leave", "Verlof", <CarryOutOutlined />),
        link("/holiday", "nav.holidays", "Feestdagen", <GiftOutlined />),
        link("/expense", "nav.expenses", "Declaraties", <DollarOutlined />),
        link("/mileage", "nav.mileage", "Kilometers", <CarOutlined />),
        link("/recruitment-workspace/attendance", "nav.attendance", "Aanwezigheid", <FieldTimeOutlined />),
        link("/organization", "nav.organisation", "Organisatie", <BankOutlined />),
      ]),
      group("g-admin", "nav.group.admin", "Beheer", [
        link("/recruitment-workspace/workflows", "nav.workflows", "Workflows", <BranchesOutlined />),
        link("/recruitment-workspace/skills", "nav.skills", "Skills", <TagsOutlined />),
        link("/recruitment-workspace/settings", "nav.masterdata", "Stamgegevens", <SettingOutlined />),
        link("/setting", "nav.settings", "Instellingen", <SettingOutlined />),
        link("/permissions", "nav.permissions", "Rechten", <SafetyCertificateOutlined />),
        link("/rules", "nav.rules", "Regels", <BranchesOutlined />),
      ]),
    ], user);
  }, [user, intl]);

  return (
    <Menu
      className="rdm-unified-nav stw-nav"
      mode="inline"
      theme="dark"
      inlineCollapsed={collapsed}
      items={items}
      selectedKeys={[activeRouteFor(location.pathname)]}
    />
  );
}

UnifiedNavMenu.propTypes = {
  user: PropTypes.object,
  collapsed: PropTypes.bool,
};

const mapStateToProps = ({ auth }) => ({ user: auth.userDetails || {} });

export default connect(mapStateToProps)(UnifiedNavMenu);
