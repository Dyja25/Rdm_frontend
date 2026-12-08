import PageHeader from "../../Components/UI/Patterns/PageHeader";
import React, { Suspense } from "react";
import ReportHeader from "./Child/ReportHeader";
import { BundleLoader } from "../../Components/Placeholder";
import { connect } from "react-redux";
import { setTimeRangeReport } from "./ReportAction";
import { bindActionCreators } from "redux";
import Requirement from "./Child/MyViewReports/Requirement";
import Selected from "./Child/MyViewReports/Selected";
import dayjs from "dayjs";
import PropTypes from "prop-types";
import { Alert } from "antd";
import { BarChartOutlined } from "@ant-design/icons";
import "./reports.css";

import { tNow } from "../../Language/useT";
class Reports extends React.Component {
  componentDidMount() {
    const { setTimeRangeReport, startDate, endDate } = this.props;
    if (!startDate || !endDate) {
      setTimeRangeReport(dayjs().startOf("day"), dayjs().endOf("day"));
    }
  }
  render() {
    const { reportViewType, selectedReportType } = this.props;
    return (
      <main className="rdm-reports-page">
        <PageHeader title={tNow("Rapporten")} subtitle={tNow("Bekijk recruitmentresultaten voor de gekozen periode.")} />
        <ReportHeader />
        <Suspense fallback={<BundleLoader />}>
          {reportViewType === "ME" && (
            <>

              {!(["Requirements", "Selected"].includes(selectedReportType)) && (
                <section className="rdm-reports-empty" aria-label={tNow("Kies een rapport")}>
                  <div className="rdm-reports-empty-icon"><BarChartOutlined /></div>
                  <h2>{tNow("Kies een rapport om te beginnen")}</h2>
                  <p>{tNow("Kies hierboven Vacatures of Geselecteerd talent. Daarna kun je de periode aanpassen en het rapport exporteren.")}</p>
                </section>
              )}

              {selectedReportType === "Requirements" && <Requirement />}
              {selectedReportType === "Selected" && <Selected />}
            </>
          )}
          {reportViewType === "ALL" && (
            <>

              <Alert
                className="rdm-reports-unavailable"
                type="warning"
                showIcon
                message={tNow("Organisatierapportage nog niet beschikbaar")}
                description={tNow("De controle op organisatietoegang en de datumfiltering moeten eerst worden afgerond. Gebruik voorlopig Mijn overzicht; dit toont uitsluitend het persoonlijke rapport en vervangt geen organisatierapport.")}
              />

            </>
          )}
        </Suspense>
      </main>
    );
  }
}

Reports.propTypes = {
  setTimeRangeReport: PropTypes.func.isRequired,
  startDate: PropTypes.string,
  endDate: PropTypes.string,
  reportViewType: PropTypes.string.isRequired,
  selectedReportType: PropTypes.string.isRequired,
  selectedSubReportType: PropTypes.string.isRequired,
};

const mapStateToProps = ({ auth, report }) => ({
  reportViewType: report.reportViewType,
  selectedReportType: report.selectedReportType,
  fiscalStartDate: auth.userDetails.fiscalMapper?.fiscalStartDate,
  fiscalEndDate: auth.userDetails.fiscalMapper?.fiscalEndDate,
  selectedSubReportType: report.selectedSubReportType,
  startDate: report.startDate,
  endDate: report.endDate,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      setTimeRangeReport,
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(Reports);
