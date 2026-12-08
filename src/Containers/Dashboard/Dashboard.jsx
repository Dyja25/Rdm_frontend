import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import {
  setSelectedTimeIntervalReport,
  setTimeRangeReport,
  getDateWiseList,
} from "./DashboardAction";
import { StyledRangePicker } from "../../Components/UI/Antd";
import { Link } from "react-router-dom";
import DashboardTable2 from "./Child/DashboardTable2.jsx";
import "./dashboard-modern.css";

const normalizeDashboardNumber = (value) => {
  if (value === 0 || value === "0") return 0;
  if (value === null || value === undefined || value === "") return 0;
  const numericValue = Number(value);
  return Number.isNaN(numericValue) ? value : numericValue;
};

const safeRows = (value) => (Array.isArray(value) ? value : []);

const getNumericField = (row, fieldNames) => {
  for (const fieldName of fieldNames) {
    const value = row?.[fieldName];
    if (value !== null && value !== undefined && value !== "") {
      const numericValue = Number(value);
      return Number.isNaN(numericValue) ? 0 : numericValue;
    }
  }
  return 0;
};

const sumRowsByFields = (rows, fieldNames) =>
  rows.reduce((total, row) => total + getNumericField(row, fieldNames), 0);

class Dashboard extends Component {
  componentDidMount() {
    this.fetchDashboardData(this.props);
  }

  componentDidUpdate(prevProps) {
    if (
      prevProps.recruiterId !== this.props.recruiterId ||
      prevProps.startDate !== this.props.startDate ||
      prevProps.endDate !== this.props.endDate
    ) {
      this.fetchDashboardData(this.props);
    }
  }

  fetchDashboardData = (props) => {
    const { getDateWiseList, recruiterId, startDate, endDate } = props;
    if (recruiterId && startDate && endDate) {
      getDateWiseList(recruiterId, startDate, endDate);
    }
  };

  renderDateFilters() {
    const { dateRangeList, setSelectedTimeIntervalReport } = this.props;
    const safeRanges = Array.isArray(dateRangeList) ? dateRangeList : [];

    return (
      <div className="rdm-exact-date-card">
        <div className="rdm-exact-date-presets">
          {safeRanges.map((time) => (
            <button
              type="button"
              key={time.id || time.value}
              className={`rdm-exact-date-pill ${time.isSelected ? "is-active" : ""}`}
              onClick={() => setSelectedTimeIntervalReport(time)}
              disabled={time.disabled}
            >
              {time.value}
            </button>
          ))}
        </div>
        <StyledRangePicker
          className="rdm-exact-range-picker"
          onChange={(range) => {
            if (range && range[0] && range[1]) {
              this.props.setTimeRangeReport(range[0], range[1]);
            }
          }}
        />
      </div>
    );
  }

  render() {
    const data = this.props.showDatelist || {};
    const openRequirementRows = safeRows(this.props.tableDashboard2);
    const openRecruitmentCount = openRequirementRows.length;

    // Keep these values contract-compatible with the old dashboard JumpStartBox cards.
    // The old Vite dashboard used showDatelist.openRequirement/taggedProfile/selectted/onboarded
    // and showed empty/missing values as 0, not as a placeholder dash.
    
        // These KPI cards must mirror the old dashboard table values.
    // tableDashboard2 is the source for the visible open recruitment table:
    // - Requirements: number of rows
    // - Positions: sum of each row.number
    // - Profiles Submitted: sum of each row.offered
    // - Profiles Selected: sum of each row.closedPosition
    // - On Boarded: sum of each row.onBoardNo
    const dashboardMetrics = {
      requirements: openRecruitmentCount,
      positions: sumRowsByFields(openRequirementRows, [
        "number",
        "positions",
        "position",
        "noOfPosition",
        "noOfPositions",
      ]),
      profilesSubmitted: sumRowsByFields(openRequirementRows, [
        "offered",
        "taggedProfile",
        "profilesSubmitted",
        "profileSubmitted",
      ]),
      profilesSelected: sumRowsByFields(openRequirementRows, [
        "closedPosition",
        "selectted",
        "selected",
        "profilesSelected",
        "profileSelected",
      ]),
      onboarded: sumRowsByFields(openRequirementRows, [
        "onBoardNo",
        "onboarded",
        "onBoarded",
        "totalOnboarded",
      ]),
    };

    const kpis = [
      {
        label: "OPENSTAANDE AANVRAGEN",
        value: dashboardMetrics.requirements,
        caption: "Requirements",
        tone: "orange",
        icon: "●",
      },
      {
        label: "BESCHIKBARE POSITIES",
        value: dashboardMetrics.positions,
        caption: "Positions",
        tone: "blue",
        icon: "▣",
      },
      {
        label: "AANGEBODEN PROFIELEN",
        value: dashboardMetrics.profilesSubmitted,
        caption: "Profiles Submitted",
        tone: "green",
        icon: "■",
      },
      {
        label: "GESELECTEERDE TALENTEN",
        value: dashboardMetrics.profilesSelected,
        caption: "Profiles Selected",
        tone: "navy",
        icon: "▣",
      },
      {
        label: "GESTARTE ONBOARDING",
        value: dashboardMetrics.onboarded,
        caption: "On Boarded",
        tone: "purple",
        icon: "◆",
      },
    ];

    const flow = [
      {
        title: "Requirements",
        description: "Openstaande aanvragen die opgevolgd moeten worden.",
        metric: dashboardMetrics.requirements,
        unit: "OPEN",
        tone: "orange",
        icon: "♙",
      },
      {
        title: "Positions",
        description: "Beschikbare posities binnen de actuele selectie.",
        metric: dashboardMetrics.positions,
        unit: "POSITIES",
        tone: "blue",
        icon: "♧",
      },
      {
        title: "Profiles submitted",
        description: "Profielen die zijn aangeboden binnen de gekozen periode.",
        metric: dashboardMetrics.profilesSubmitted,
        unit: "PROFIELEN",
        tone: "green",
        icon: "✓",
      },
      {
        title: "Selected",
        description: "Talenten/profielen die door zijn naar selectie.",
        metric: dashboardMetrics.profilesSelected,
        unit: "GESELECTEERD",
        tone: "purple",
        icon: "▱",
      },
      {
        title: "Onboarded",
        description: "Gestarte onboarding vanuit recruitment.",
        metric: dashboardMetrics.onboarded,
        unit: "ONBOARDED",
        tone: "green",
        icon: "✓",
      },
      {
        title: "Open recruitment",
        description: "Regels in de open requirements-tabel hieronder.",
        metric: openRecruitmentCount,
        unit: "RECORDS",
        tone: "blue",
        icon: "▥",
      },
    ];

    const quickLinks = [
      { label: "Talent beheren", icon: "♙", to: "/candidate" },
      { label: "Requirements", icon: "○", to: "/requirement" },
      { label: "Opportunities", icon: "✓", to: "/opportunity" },
      { label: "Rapportages", icon: "▥", to: "/reports" },
    ];

    return (
      <main className="rdm-exact-dashboard-shell">
        <section className="rdm-exact-hero">
          <div className="rdm-exact-hero-copy">
            <div className="rdm-exact-pills">
              <span className="rdm-exact-pill rdm-exact-pill-blue">Recruitment</span>
              <span className="rdm-exact-pill rdm-exact-pill-green">User</span>
              <span className="rdm-exact-pill rdm-exact-pill-plain">Today</span>
            </div>
            <h1>Recruitment dashboard</h1>
            <p>
              Actueel overzicht van requirements, posities, profielen, selectie en onboarding. De waarden hieronder komen direct
              uit de bestaande dashboard-API en volgen de gekozen periode.
            </p>
          </div>
          <div className="rdm-exact-hero-filter">{this.renderDateFilters()}</div>
        </section>

        <section className="rdm-exact-kpi-grid">
          {kpis.map((item) => (
            <article className="rdm-exact-kpi-card" key={item.label}>
              <div className={`rdm-exact-icon-bubble tone-${item.tone}`}>{item.icon}</div>
              <div className="rdm-exact-kpi-content">
                <div className="rdm-exact-kpi-label">{item.label}</div>
                <strong>{item.value}</strong>
                <span>{item.caption}</span>
              </div>
            </article>
          ))}
        </section>

        {/* <section className="rdm-exact-flow-section">
          <div className="rdm-exact-section-header">
            <div>
              <span className="rdm-exact-section-eyebrow">LIVE RECRUITMENT FLOW</span>
              <h2>Van aanvraag tot onboarding</h2>
              <p>Geen statische voorbeeldwaarden: iedere stap gebruikt dezelfde actuele dashboarddata als de KPI-kaarten.</p>
            </div>
            <button type="button" className="rdm-exact-today-button">
              <span>□</span> Today
            </button>
          </div>

          <div className="rdm-exact-flow-grid">
            {flow.map((step, index) => (
              <article className="rdm-exact-flow-card" key={step.title}>
                <span className={`rdm-exact-step-number tone-${step.tone}`}>{index + 1}</span>
                <div className={`rdm-exact-icon-bubble rdm-exact-flow-icon tone-${step.tone}`}>{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <div className="rdm-exact-flow-footer">
                  <strong>{step.metric}</strong>
                  <span>{step.unit}</span>
                </div>
              </article>
            ))}
          </div>
        </section> */}

        <section className="rdm-exact-open-table-section">
          <div className="rdm-exact-open-table-header">
            <div>
              <span className="rdm-exact-section-eyebrow">OPEN RECRUITMENT</span>
              <h2>Open requirements</h2>
              <p>Actuele openstaande recruitmentregels uit dezelfde bestaande dashboardtabel.</p>
            </div>
            <div className="rdm-exact-open-count">
              <strong>{openRecruitmentCount}</strong>
              <span>records</span>
            </div>
          </div>
          <div className="rdm-exact-table-wrap">
            <DashboardTable2 />
          </div>
        </section>

        <section className="rdm-exact-quick-links">
          {quickLinks.map((item) => (
            <Link to={item.to} key={item.label} className="rdm-exact-quick-link">
              <span>{item.icon}</span>
              {item.label}
              <b>→</b>
            </Link>
          ))}
        </section>
      </main>
    );
  }
}

const mapStateToProps = ({ dashboard, auth }) => ({
  showDatelist: dashboard?.showDatelist || {},
  tableDashboard2: dashboard?.tableDashboard2 || [],
  fetchingDatewiseReport: dashboard?.fetchingDatewiseReport,
  dateRangeList: dashboard?.dateRangeList || [],
  startDate: dashboard?.startDate,
  endDate: dashboard?.endDate,
  recruiterId: auth?.userDetails?.userId,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      getDateWiseList,
      setSelectedTimeIntervalReport,
      setTimeRangeReport,
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(Dashboard);
