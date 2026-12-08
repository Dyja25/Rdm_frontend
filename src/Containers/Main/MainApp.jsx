import PageHeader from "../../Components/UI/Patterns/PageHeader";
import AppErrorBoundary from '../../Helpers/ErrorBoundary/AppErrorBoundary';
import RouteAccess from '../../Helpers/Auth/FrontendRouteGuard.jsx';
import { canAccessRoute } from '../../Helpers/Auth/routeAccess';
import NotFound from './NotFound';
import { lazy, Suspense, useEffect, useState, } from "react";
import { Routes, Link, Route, Navigate, useLocation, } from "react-router-dom";
import { connect } from "react-redux";
import { useIntl } from "react-intl";
import { bindActionCreators } from "redux";
import { Button, Dropdown, Layout, message } from "antd";
import { CloseOutlined, MenuFoldOutlined, MenuUnfoldOutlined, PlusOutlined } from "@ant-design/icons";
import { setLanguage } from "../../Language/LanguageAction";
import {
  ApplicationWrapper,
  LayoutWrapper,
} from "../../Components/UI/Layout";

import {getOpportunityRecord} from "../Opportunity/OpportunityAction";
import { getPresentNotifications } from "../Notification/NotificationAction";
import { Select } from "antd";
import { BundleLoader } from "../../Components/Placeholder";
import MultiAvatar from "../../Components/UI/Elements/MultiAvatar.jsx";
const AccountOverview = lazy(() => import("./AccountOverview.jsx"));
import {getRequirementRecord} from "../Requirement/RequirementAction";
import NavMenu from "../Main/NavMenu.jsx";
const Call = lazy(() => import("../Call/Call"));
const Holiday = lazy(() => import("../Holiday/Holiday"));
const Reports = lazy(() => import("../Reports/Reports"));
const Partner = lazy(() => import("../Partner/Partner"));
import ProfileDropdown from "./ProfileDropdown.jsx";
import StartStop from "../Main/Start&Stop/StartStop.jsx"
import NotificationPopover from "../Notification/NotificationPopover.jsx"
import { updateUserById } from "../Auth/AuthAction";
const Category = lazy(() => import("../Settings/Category/Category.jsx"));
const Recruitment = lazy(() => import("../Settings/Recruitement/Recruitment.jsx"));
const CategoryTab = lazy(() => import("../Settings/Category/CategoryTab.jsx"));
const Rules = lazy(() => import("../Rules/Rules.jsx"));
const Template = lazy(() => import("../Template/Template.jsx"));
const Library = lazy(() => import("../Settings/Library/Library.jsx"));
import SettingsDropdown from "../Settings/SettingsDropdown.jsx"
const CustomerDetail = lazy(() => import("../Customer/Child/CustomerDetail/CustomerDetail.jsx"));
const EmployeeDetails = lazy(() => import("../Employees/Child/EmployeeGroup/EmployeeDetails/EmployeeDetails.jsx"));
import "../../styles/modern-crm.css";
import "../../styles/legacy-workspace.css";
import "./MainWorkspace.css";
import "../../styles/stw-theme.css";
import stwLogo from "../../assets/Images/stw-logo_page_1.png";
const Settings = lazy(() => import("../Settings/Settings.jsx"));
const Customer = lazy(() => import("../Customer/Customer.jsx"));
const Publish = lazy(() => import("../Publish/Publish.jsx"));
const Opportunity = lazy(() => import("../Opportunity/Opportunity.jsx"));
const Profile = lazy(() => import("../Profile/Profile.jsx"));
const Permissions = lazy(() => import("../Permissions/Permissions.jsx"));
const Organization = lazy(() => import("../Organization/Organization.jsx"));

const Planner = lazy(() => import("../Planner/Planner.jsx"));

const Mileage = lazy(() => import("../Mileage/Mileage.jsx"));
const Expense = lazy(() => import("../Expense/Expense.jsx"));
const Employees = lazy(() => import("../Employees/Employees.jsx"));
const Task = lazy(() => import("../Task/Task.jsx"));
const Event = lazy(() => import("../Event/Event.jsx"));
const Leave = lazy(() => import("../Leave/Leave.jsx"));
const ChangePassword = lazy(() => import("../Auth/ChangePassword.jsx"));
const Contact = lazy(() => import("../Contact/Contact.jsx"));
const Candidate = lazy(() => import("../Candidate/Candidate.jsx"));

const RecruitmentWorkspaceDashboard = lazy(() => import("../RecruitmentWorkspace/pages/RecruitmentDashboard.jsx"));
const RecruitmentWorkspaceNewVacancy = lazy(() => import("../RecruitmentWorkspace/pages/NewVacancyPage.jsx"));
const RecruitmentWorkspaceVacancies = lazy(() => import("../RecruitmentWorkspace/pages/VacancyListPage.jsx"));
const RecruitmentWorkspaceVacancyDetail = lazy(() => import("../RecruitmentWorkspace/pages/VacancyDetailPage.jsx"));
const RecruitmentWorkspaceTalentNew = lazy(() => import("../RecruitmentWorkspace/pages/QuickTalentPage.jsx"));
const RecruitmentWorkspaceTalentList = lazy(() => import("../RecruitmentWorkspace/pages/TalentListPage.jsx"));
const RecruitmentWorkspaceTalentDetail = lazy(() => import("../RecruitmentWorkspace/pages/TalentDetailPage.jsx"));
const RecruitmentWorkspaceCustomerList = lazy(() => import("../RecruitmentWorkspace/pages/CustomerListPage.jsx"));
const RecruitmentWorkspaceCustomerDetail = lazy(() => import("../RecruitmentWorkspace/pages/CustomerDetailPage.jsx"));
const RecruitmentWorkspaceContactList = lazy(() => import("../RecruitmentWorkspace/pages/ContactListPage.jsx"));
const RecruitmentWorkspaceContactDetail = lazy(() => import("../RecruitmentWorkspace/pages/ContactDetailPage.jsx"));
const RecruitmentWorkspaceCustomerNew = lazy(() => import("../RecruitmentWorkspace/pages/NewCustomerContactPage.jsx"));
const RecruitmentWorkspaceOpportunityList = lazy(() => import("../RecruitmentWorkspace/pages/OpportunityListPage.jsx"));
const RecruitmentWorkspaceOpportunityDetail = lazy(() => import("../RecruitmentWorkspace/pages/OpportunityDetailPage.jsx"));
const RecruitmentWorkspacePartnerList = lazy(() => import("../RecruitmentWorkspace/pages/PartnerListPage.jsx"));
const RecruitmentWorkspacePartnerDetail = lazy(() => import("../RecruitmentWorkspace/pages/PartnerDetailPage.jsx"));
const RecruitmentWorkspaceSkills = lazy(() => import("../RecruitmentWorkspace/pages/SkillManagementPage.jsx"));
const RecruitmentWorkspacePipeline = lazy(() => import("../RecruitmentWorkspace/pages/PipelineBoardPage.jsx"));
const RecruitmentWorkspaceWorkflows = lazy(() => import("../RecruitmentWorkspace/pages/WorkflowManagementPage.jsx"));
const RecruitmentWorkspaceSettings = lazy(() => import("../RecruitmentWorkspace/pages/WorkspaceSettingsPage.jsx"));
const RecruitmentWorkspaceCommission = lazy(() => import("../RecruitmentWorkspace/pages/CommissionPage.jsx"));
const RecruitmentWorkspaceAttendance = lazy(() => import("../RecruitmentWorkspace/pages/AttendancePage.jsx"));
const RecruitmentWorkspaceJobBoards = lazy(() => import("../RecruitmentWorkspace/pages/JobBoardsPage.jsx"));
const ContactDetail = lazy(() =>
  import("../Contact/Child/ContactDetail/ContactDetail.jsx")
);

const CandidateDetails = lazy(() =>
  import("../Candidate/Child/CandidateTable/CandidateDetails/CandidateDetails.jsx")
);

const OpportunityDetail = lazy(() =>
  import("../Opportunity/Child/OpportunityDetail/OpportunityDetail.jsx")
);
const PartnerDetail = lazy(() =>
  import("../Partner/child/PartnerDetail/PartnerDetail.jsx")
)



const { Option } = Select;

const { Header, Sider } = Layout;

function MainApp(props) {
  const { pathname } = useLocation();
  const routeName = pathname.split("/").filter(Boolean)[0] || "dashboard";
  // Page introductions for inherited modules, shown in the same style as the dashboard header.
  const intl = useIntl();
  const t = (id, defaultMessage) => intl.formatMessage({ id, defaultMessage });
  // Page introductions for inherited modules, shown in the same style as the dashboard header.
  const legacyTitleRoutes = ["planner", "call", "task", "event", "library", "employees", "mileage", "expense", "publish", "profile"];
  const legacyTitles = Object.fromEntries(legacyTitleRoutes.map((route) => [route, [t(`page.${route}.title`, route), t(`page.${route}.sub`, "")]]));
  const pageTitle = pathname === `/${routeName}` ? legacyTitles[routeName] : null;
  const isModernWorkspace =
    pathname === "/dashboard" ||
    pathname === "/workflow" ||
    pathname.startsWith("/recruitment-workspace");






  const canUseRecruitment = canAccessRoute('/recruitment-workspace', props.user || {});
  const { getOpportunityRecord: loadOpportunityCount, getRequirementRecord: loadRequirementCount } = props;
  useEffect(() => {
    if (canUseRecruitment) {
      loadOpportunityCount();
      loadRequirementCount();
    }
  }, [canUseRecruitment, loadOpportunityCount, loadRequirementCount]);



  // The old, unfinished onboarding drawer referenced missing state setters here.
  // It was never rendered and could crash after loading profile metadata.






  const [collapsed, setCollapsed] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 920 : false
  );

  useEffect(() => {
    const compactNavigation = window.matchMedia("(max-width: 920px)");
    const handleCompactNavigation = (event) => {
      setCollapsed(event.matches);
    };

    handleCompactNavigation(compactNavigation);
    compactNavigation.addEventListener("change", handleCompactNavigation);

    return () => {
      compactNavigation.removeEventListener("change", handleCompactNavigation);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(max-width: 920px)").matches) setCollapsed(true);
  }, [pathname]);

  function toggle() {
    setCollapsed(!collapsed);
  }

  function handleLanguageSelect(data) {
    const user = props.user || {};
    // The backend PUT clears fields it does not receive (e.g. middle name), so the
    // current name fields are sent along with the new language preference.
    props.updateUserById({
      preferedLanguage: data,
      employeeId: props.userId,
      firstName: user.firstName,
      middleName: user.middleName,
      lastName: user.lastName,
    }, props.userId,
    () => message.success(data === "Dutch" ? "Taalvoorkeur opgeslagen." : "Language preference saved."),
    () => message.error(t("shell.languageFailed", "Taalvoorkeur kon niet worden opgeslagen.")));
  }
  const { imageId, organizationName } = props;

const organizationLogo = imageId
    ? <MultiAvatar imageId={imageId} />
    : <img src={stwLogo} alt="" className="stw-brand-mark" />;

  const quickActionItems = [
    { key: "vacancy", label: <Link to="/recruitment-workspace/vacatures/new">{t("shell.new.vacancy", "Nieuwe vacature")}</Link> },
    { key: "talent", label: <Link to="/recruitment-workspace/talent/new">{t("shell.new.talent", "Talent toevoegen")}</Link> },
    { key: "customer", label: <Link to="/recruitment-workspace/customers/new">{t("shell.new.customer", "Klant + contact")}</Link> },
    { type: "divider" },
    { key: "task", label: <Link to="/task">{t("shell.new.task", "Nieuwe taak")}</Link> },
    { key: "event", label: <Link to="/event">{t("shell.new.event", "Nieuwe afspraak")}</Link> },
  ].filter((item) => item.type !== "divider" && canAccessRoute(item.label.props.to, props.user || {}));




  return (

      <LayoutWrapper className="rdm-modern-shell rdm-v2-shell">
        <a className="rdm-skip-link" href="#rdm-main">{t("shell.skip", "Naar de inhoud")}</a>
        <Sider
          className="rdm-v2-sider"
          trigger={null}
          collapsible
          collapsed={collapsed}
          width={252}
          collapsedWidth={76}
        >
          <div className="rdm-global-brand">
            <div className="rdm-global-brand-logo">{organizationLogo}</div>
            {!collapsed && (
              <div className="rdm-global-brand-copy">
                <strong>{organizationName || "Selection to Work"}</strong>
                <span>{t("shell.product", "Recruitment")}</span>
              </div>
            )}
            {!collapsed && (
              <Button
                className="rdm-mobile-nav-close"
                type="text"
                icon={<CloseOutlined />}
                onClick={toggle}
                aria-label={t("shell.navClose", "Navigatie sluiten")}
              />
            )}
          </div>
          <div className="rdm-nav-scroll">
            <NavMenu collapsed={collapsed} />
          </div>
        </Sider>
        <LayoutWrapper className="rdm-v2-content-layout">
          <Header className="rdm-v2-topbar">
            <div className="rdm-topbar-left">
              <Button className="rdm-collapse-button" icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />} onClick={toggle} aria-label={collapsed ? t("shell.navOpen", "Navigatie openen") : t("shell.navCollapse", "Navigatie inklappen")} />
              <Select
                className="rdm-topbar-language"
                value={props.preferedLanguage}
                style={{ width: 132 }}
                onChange={handleLanguageSelect}
                aria-label={t("shell.language", "Taal")}
              >
                <Option value="English">English</Option>
                <Option value="Dutch">Nederlands</Option>
              </Select>
            </div>

            <div className="rdm-topbar-right">
              <StartStop />
              {props.department && <span className="rdm-role-badge">{props.department}</span>}
              {props.role && <span className="rdm-role-badge">{props.role}</span>}
              {quickActionItems.length > 0 && <Dropdown menu={{ items: quickActionItems }} trigger={["click"]} placement="bottomRight">
                <Button className="rdm-quick-action" type="primary" icon={<PlusOutlined />}>{t("shell.new", "Nieuw")}</Button>
              </Dropdown>}
              <SettingsDropdown />
              <div className="rdm-notification-trigger"><NotificationPopover /></div>
              <ProfileDropdown />
            </div>
          </Header>
          <ApplicationWrapper id="rdm-main" tabIndex={-1}
            className={`rdm-v2-application rdm-route-${routeName.toLowerCase()} ${isModernWorkspace ? "rdm-modern-page" : "rdm-legacy-page"}`}
          >


                {pageTitle && <PageHeader title={pageTitle[0]} subtitle={pageTitle[1]} />}
                <Suspense maxDuration={6000} fallback={<BundleLoader />}>
                  <AppErrorBoundary resetKey={pathname}><RouteAccess><Routes key={props.preferedLanguage || "default"}>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route  path="planner" element={<Planner />} />
                    <Route  path="dashboard" element={canUseRecruitment ? <RecruitmentWorkspaceDashboard /> : <AccountOverview />} />

                    <Route exact path="/workflow" element={<RecruitmentWorkspaceDashboard />} />
                    <Route exact path="/recruitment-workspace" element={<RecruitmentWorkspaceDashboard />} />
                    <Route exact path="/recruitment-workspace/dashboard" element={<RecruitmentWorkspaceDashboard />} />
                    <Route exact path="/recruitment-workspace/relaties" element={<Navigate to="/recruitment-workspace/customers" replace />} />
                    <Route exact path="/recruitment-workspace/beheer" element={<Navigate to="/recruitment-workspace/settings" replace />} />
                    <Route exact path="/recruitment-workspace/workflow" element={<Navigate to="/recruitment-workspace/workflow-board" replace />} />
                    <Route exact path="/recruitment-workspace/customers" element={<RecruitmentWorkspaceCustomerList />} />
                    <Route exact path="/recruitment-workspace/customers/new" element={<RecruitmentWorkspaceCustomerNew />} />
                    <Route exact path="/recruitment-workspace/customers/:customerId" element={<RecruitmentWorkspaceCustomerDetail />} />
                    <Route exact path="/recruitment-workspace/contacts" element={<RecruitmentWorkspaceContactList />} />
                    <Route exact path="/recruitment-workspace/contacts/:contactId" element={<RecruitmentWorkspaceContactDetail />} />
                    <Route exact path="/recruitment-workspace/opportunities" element={<RecruitmentWorkspaceOpportunityList />} />
                    <Route exact path="/recruitment-workspace/opportunities/:opportunityId" element={<RecruitmentWorkspaceOpportunityDetail />} />
                    <Route exact path="/recruitment-workspace/vendors" element={<RecruitmentWorkspacePartnerList />} />
                    <Route exact path="/recruitment-workspace/vendors/:partnerId" element={<RecruitmentWorkspacePartnerDetail />} />
                    <Route exact path="/recruitment-workspace/skills" element={<RecruitmentWorkspaceSkills />} />
                    <Route exact path="/recruitment-workspace/vacatures" element={<RecruitmentWorkspaceVacancies />} />
                    <Route exact path="/recruitment-workspace/vacatures/new" element={<RecruitmentWorkspaceNewVacancy />} />
                    <Route exact path="/recruitment-workspace/vacatures/:vacancyId" element={<RecruitmentWorkspaceVacancyDetail />} />
                    <Route exact path="/recruitment-workspace/talent" element={<RecruitmentWorkspaceTalentList />} />
                    <Route exact path="/recruitment-workspace/talent/new" element={<RecruitmentWorkspaceTalentNew />} />
                    <Route exact path="/recruitment-workspace/talent/:talentId" element={<RecruitmentWorkspaceTalentDetail />} />
                    <Route exact path="/recruitment-workspace/pipeline" element={<RecruitmentWorkspacePipeline />} />
                    <Route exact path="/recruitment-workspace/workflow-board" element={<RecruitmentWorkspacePipeline />} />
                    <Route exact path="/recruitment-workspace/workflows" element={<RecruitmentWorkspaceWorkflows />} />
                    <Route exact path="/recruitment-workspace/settings" element={<RecruitmentWorkspaceSettings />} />
                    <Route exact path="/recruitment-workspace/commission" element={<RecruitmentWorkspaceCommission />} />
                    <Route exact path="/recruitment-workspace/attendance" element={<RecruitmentWorkspaceAttendance />} />
                    <Route exact path="/recruitment-workspace/jobboards" element={<RecruitmentWorkspaceJobBoards />} />

                    <Route  path="profile" element={<Profile />} />
                    <Route  path="permissions" element={<Permissions />} />
                    <Route  path="mileage" element={<Mileage />} />
                    <Route  path="expense" element={<Expense />} />
                    <Route  path="employees" element={<Employees />} />
                    <Route  path="holiday" element={<Holiday />} />
 <Route
                      exact
                      path="organization"
                      element={<Organization />}
                    />
                    <Route exact path="/leave" element={<Leave />} />
                    <Route exact path="/rules" element={<Rules />} />
                    <Route exact path="/template" element={<Template />} />
                    {/* <Route exact path="/documents" component={Documents} /> */}
                    <Route exact path="/category" element={<Category />} />
                    <Route exact path="/categoryTab" element={<CategoryTab />} />
                    {/* <Route exact path="/task" component={Task} /> */}
                    <Route exact path="/library" element={<Library />} />
                    <Route exact path="/planner" element={<Planner />} />
                    <Route exact path="/setting" element={<Settings />} />
                    <Route exact path="/reports" element={<Reports />} />
                    <Route exact path="/partner" element={<Partner />} />
                    <Route exact path="/call" element={<Call />} />
                    <Route exact path="/task" element={<Task />} />
                    <Route exact path="/event" element={<Event />} />

                    <Route
                      exact
                      path="/change-password"
                      element={<ChangePassword />}
                    />

                     <Route
                      exact
                      path="/partner/:partnerId"
                      element={<PartnerDetail/>}
                    />

                    <Route exact path="/recruite" element={<Recruitment />} />
                    <Route exact path="/contact" element={<Contact />} />
                    <Route exact path="/customer" element={<Customer />} />
                    <Route exact path="/publish" element={<Publish />} />
                    <Route exact path="/opportunity" element={<Opportunity />} />
                    <Route exact path="/candidate" element={<Candidate />} />

                    <Route exact path="/opportunity" element={<Opportunity />} />
                     <Route
                      exact
                      path="/contact/:contactId"
                      element={<ContactDetail/>}
                    />
                      <Route
                      exact
                      path="/candidate/:candidateId"
                      element={<CandidateDetails/>}
                    />
                     <Route
                      exact
                      path="/customer/:customerId"
                      element={<CustomerDetail/>}
                    />


                    <Route
                      exact
                      path="/opportunity/:opportunityId"
                      element={<OpportunityDetail/>}
                    />
                     <Route
                      exact
                      path="/employee/:employeeId"
                      element={<EmployeeDetails/>}
                    />
                    {/* <Route
                      exact
                      path="/opportunity/:opportunityId"
                      element={<OpportunityDetail />}
                    /> */}
                    {/* <Route
                      exact
                      path="/partner/:partnerId"
                      element={<PartnerDetail />}
                    /> */}
                    {/* <PotectedRoute exact path="/users" component={Users} /> */}
                    {/* <Route
                      exact
                      path="/import/account"
                      element={<AccountImport />}
                    /> */}
                    <Route exact path="/requirement" element={<Navigate to="/recruitment-workspace/vacatures" replace />} />

                    <Route  path="demand" element={<Navigate to="/dashboard" replace />} />

                 <Route path="*" element={<NotFound />} /></Routes></RouteAccess></AppErrorBoundary>
                </Suspense>

          </ApplicationWrapper>
        </LayoutWrapper>
      </LayoutWrapper>


  );
}


const mapStateToProps = ({
 auth, language
}) => ({
   language: language.language,
  user: auth.userDetails,
  userDetails: auth.userDetails,
  // employeeId: auth.userDetails.employeeId,
  userId:auth.userDetails.employeeId,
  organization:
    auth.userDetails &&
    auth.userDetails.metaData &&
    auth.userDetails.metaData.organization,
  department: auth.userDetails && auth.userDetails.department,
  role: auth.userDetails && auth.userDetails.role,
  // orgImageId:auth.userDetails.orgImageId,

  imageId:
    (auth.userDetails &&
      auth.userDetails.metaData &&
      auth.userDetails.metaData.orgImageId) ||
    "",
  organizationName:
    (auth.userDetails &&
      auth.userDetails.metaData &&
      auth.userDetails.metaData.organization &&
      auth.userDetails.metaData.organization.organizationName) ||
    "",

  preferedLanguage: auth.userDetails.preferedLanguage,
  organizationDetails: auth.organizationDetails
});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
       getPresentNotifications,
      updateUserById,
      setLanguage,
      getOpportunityRecord,
      getRequirementRecord,
    },
    dispatch
  );
export default connect(mapStateToProps, mapDispatchToProps)(MainApp);
