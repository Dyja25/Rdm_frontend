import PageHeader from "../../../Components/UI/Patterns/PageHeader";
import PropTypes from 'prop-types';
import "react";
import { Link, useLocation } from "react-router-dom";
import {
  AppstoreOutlined,
  PlusCircleOutlined,
  UnorderedListOutlined,
  TeamOutlined,
  ApartmentOutlined,
  SettingOutlined,
  BankOutlined,
  BranchesOutlined,
  SolutionOutlined,
  ShopOutlined,
  DatabaseOutlined,
  ContactsOutlined,
} from "@ant-design/icons";
import "../RecruitmentWorkspace.css";
import "../stw-workspace.css";

const navItems = [
  {
    path: "/recruitment-workspace/dashboard",
    label: "Dashboard",
    description: "Home",
    icon: <AppstoreOutlined />,
    quickLinks: [{ path: "/recruitment-workspace/vacatures/new", label: "Nieuwe vacature", icon: <PlusCircleOutlined /> }],
  },
  {
    path: "/recruitment-workspace/vacatures",
    label: "Vacatures",
    description: "Dagelijks werk",
    icon: <UnorderedListOutlined />,
    quickLinks: [{ path: "/recruitment-workspace/vacatures/new", label: "Nieuwe vacature", icon: <PlusCircleOutlined /> }],
  },
  {
    path: "/recruitment-workspace/talent",
    label: "Talent",
    description: "Kandidaten",
    icon: <TeamOutlined />,
    quickLinks: [{ path: "/recruitment-workspace/talent/new", label: "Talent toevoegen", icon: <PlusCircleOutlined /> }],
  },
  {
    path: "/recruitment-workspace/workflow-board",
    label: "Workflow",
    description: "Board",
    icon: <ApartmentOutlined />,
    aliases: ["/recruitment-workspace/pipeline"],
  },
  {
    path: "/recruitment-workspace/customers",
    label: "Relaties",
    description: "Klanten en netwerk",
    icon: <ContactsOutlined />,
    aliases: ["/recruitment-workspace/contacts", "/recruitment-workspace/vendors", "/recruitment-workspace/opportunities"],
    children: [
      { path: "/recruitment-workspace/customers", label: "Klanten", icon: <BankOutlined /> },
      { path: "/recruitment-workspace/contacts", label: "Contactpersonen", icon: <ContactsOutlined /> },
      { path: "/recruitment-workspace/vendors", label: "Vendors", icon: <ShopOutlined /> },
      { path: "/recruitment-workspace/opportunities", label: "Opportunities", icon: <SolutionOutlined /> },
      { path: "/recruitment-workspace/customers/new", label: "Klant + contact", icon: <PlusCircleOutlined /> },
    ],
  },
  {
    path: "/recruitment-workspace/settings",
    label: "Beheer",
    description: "Configuratie",
    icon: <SettingOutlined />,
    aliases: ["/recruitment-workspace/workflows", "/recruitment-workspace/skills"],
    children: [
      { path: "/recruitment-workspace/workflows", label: "Workflows", icon: <BranchesOutlined /> },
      { path: "/recruitment-workspace/skills", label: "Skills", icon: <DatabaseOutlined /> },
      { path: "/recruitment-workspace/settings", label: "Settings", icon: <SettingOutlined /> },
    ],
  },
];

export default function WorkspaceLayout({ title, subtitle, actions, children }) {
  const location = useLocation();
  const isActive = (item) => {
    const paths = [item.path, ...(item.aliases || [])];
    return paths.some((path) => location.pathname === path || (path !== "/recruitment-workspace/dashboard" && location.pathname.startsWith(`${path}/`)));
  };

  return (
    <div className="rw-shell rw-shell-embedded">
      <aside className="rw-sidebar">
        <div className="rw-brand">
          <div className="rw-brand-icon"><BankOutlined /></div>
          <div>
            <strong>Recruitment 2.0</strong>
            <span>Recruiter workspace</span>
          </div>
        </div>

        <nav className="rw-nav">
          {navItems.map((item) => {
            const active = isActive(item);
            return (
              <div key={item.path} className={active ? "rw-nav-group active" : "rw-nav-group"}>
                <Link to={item.path} className="rw-nav-item">
                  <span className="rw-nav-icon">{item.icon}</span>
                  <span className="rw-nav-label"><strong>{item.label}</strong><small>{item.description}</small></span>
                </Link>
                {active && (item.children || item.quickLinks) && (
                  <div className="rw-subnav">
                    {(item.children || item.quickLinks).map((child) => (
                      <Link key={child.path} to={child.path} className={location.pathname === child.path || location.pathname.startsWith(`${child.path}/`) ? "active" : ""}>
                        {child.icon}
                        <span>{child.label}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="rw-sidebar-note">
          <strong>Vacature centraal</strong>
          <span>Opportunity, Requirement en RecruitPro blijven technisch RDM, maar recruiters werken hier vanuit vacatures, talent en workflow.</span>
        </div>
      </aside>

      <main className="rw-main">
        <PageHeader title={title} subtitle={subtitle} actions={actions} />
        {children}
      </main>
    </div>
  );
}

WorkspaceLayout.propTypes = { title: PropTypes.string, subtitle: PropTypes.node, actions: PropTypes.node, children: PropTypes.node };
