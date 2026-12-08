import React from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import dayjs from "dayjs";
import { Alert, Empty, Button, Tooltip } from "antd";
import { FilePdfOutlined, FileExcelOutlined, FileTextOutlined } from "@ant-design/icons";
import { FlexContainer } from "../../../../Components/UI/Layout";
import { StyledTable } from "../../../../Components/UI/Antd";
import "../../../../Components/UI/Elements/HeaderText.jsx";
import Spacer from "../../../../Components/UI/Elements/Spacer.jsx";
import "../../../../Components/UI/Elements/SubTitle.jsx";
import { BundleLoader } from "../../../../Components/Placeholder";
// import { getAllLatestContacts } from "../../../Contact/ContactAction";
import { myViewReport,getSalesReports } from "../../ReportAction";
import styled from "styled-components";
import { FormattedMessage } from "react-intl";
import { exportReportCsv, exportReportExcel, exportReportPdf } from "../../reportExports";

import { tNow } from "../../../../Language/useT";
class Selected extends React.Component {
  constructor() {
    super();

    var today = new Date(),
      date =
        today.getFullYear() +
        "-" +
        (today.getMonth() + 1) +
        "-" +
        today.getDate();

    this.state = {
      date: date,
    };
  }
  componentDidMount() {

    if(this.props.role==="USER"&&this.props.user.department==="Recruiter"){
      const { myViewReport, recruiterId, startDate, endDate } = this.props;
    myViewReport(recruiterId,"selected", startDate, endDate);

    }else{
      const { getSalesReports, userId, startDate, endDate } = this.props;
      getSalesReports(userId, "selected", startDate, endDate);

    }

    // const { myViewReport, userId, startDate, endDate } = this.props;
    // myViewReport(userId, "Recruitment", startDate, endDate);

    }
  componentDidUpdate(previousProps) {
    const nextProps = this.props;
    if (

       previousProps.startDate !== nextProps.startDate ||
      previousProps.endDate !== nextProps.endDate
    ) {

      if(this.props.role==="USER"&&this.props.user.department==="Recruiter"){
        const { myViewReport, recruiterId, startDate, endDate } = nextProps;
      myViewReport(recruiterId,"selected", startDate, endDate);

      }else{
        const { getSalesReports, userId, startDate, endDate } = nextProps;
        getSalesReports(userId, "selected", startDate, endDate);

      }
    }

  }
  render() {
    const { myViewReportData, fetchingMyViewReport } = this.props;
    const recruiterView = this.props.role === "USER" && this.props.user.department === "Recruiter";
    const source = recruiterView ? myViewReportData : this.props.reportsSales;
    const reportData = Array.isArray(source) ? source : [];
    const reportLoading = recruiterView ? fetchingMyViewReport : this.props.fetchingSalesReports;
    const reportError = recruiterView ? this.props.fetchingMyViewReportError : this.props.fetchingSalesReportsError;
    const columns = [
      {
        title: "",
        width: "2%",
      },
      {
        // title: tNow("Vacature"),
         title: <FormattedMessage id="app.requirement" defaultMessage="Requirement"/>,
        dataIndex: "requirementName",
      },
      {
        // title: tNow("Job-ID"),
                 title: <FormattedMessage id="app.jobId" defaultMessage="Job Id"/>,

        dataIndex: "jobOrder",
      },
      {
        // title: tNow("Aangemaakt op"),
        title: <FormattedMessage id="app.createdon" defaultMessage="Created On"/>,

        dataIndex: "creationDate",
        render: (text, item) => {
          const endDate = dayjs(item.creationDate).format("ll");
          return <span>{endDate}</span>;
        },
      },
      {
        // title: tNow("Startdatum"),
         title: <FormattedMessage id="app.startdate" defaultMessage="Start Date"/>,
        dataIndex: "avilableDate",
      },
      {
        title: tNow("Sponsor"),
        dataIndex: "sponserName",
      },
      {
        // title: tNow("Skills"),
         title: <FormattedMessage id="app.skillSet" defaultMessage="Skill Set"/>,
        dataIndex: "skillName",
        //   defaultSortOrder: "descend",
        //   sorter: (a, b) => a.designation - b.designation,
      },
      {
        // title: tNow("Voorgesteld"),
         title: <FormattedMessage id="app.submitted" defaultMessage="Submitted"/>,
        dataIndex: "offered",
      },
      {
        // title: tNow("Geselecteerd"),
         title: <FormattedMessage id="app.selected" defaultMessage="Selected"/>,
        dataIndex: "closedPosition",
      },
      {
        // title: tNow("In dienst"),
         title: <FormattedMessage id="app.onBoarded" defaultMessage="Onboarded"/>,
        dataIndex: "onBoardNo",
      },
    ];
    if (recruiterView ? fetchingMyViewReport : this.props.fetchingSalesReports) {
      return <BundleLoader />;
    }
    return (
      <FlexContainer>
        <PDFPreviewTable className="rdm-report-result">
          <header className="rdm-report-result-heading"><h2>Geselecteerd talent</h2><p>{reportData.length} resultaten in de gekozen periode</p></header>
          {reportError && <Alert type="error" showIcon message={tNow("Rapport kon niet worden geladen")} description={tNow("Controleer je verbinding en kies de periode opnieuw. Er wordt geen oud rapport geëxporteerd.")} />}
          <StyledTable
            className="rdm-people-table"
            // rowSelection={rowSelection}
             rowKey="recruitmentId"
            columns={columns}
            // Loading={fetchingAllLatestContacts}
            dataSource={reportData}
            loading={reportLoading}
            onChange={this.onChange}
            locale={{
              emptyText: (
                <Empty description={"Geen resultaten in deze periode"} />
              ),
            }}
            pagination={false}
            scroll={{ x: "max-content" }}
          />
          <Spacer />
          <FlexContainer
            className="rdm-report-export-actions"
            justifyContent="flex-end"
            style={{ padding: "0em 1.25em" }}
          >
            <Tooltip title={"Generate PDF"}>
              <Button
                icon={<FilePdfOutlined />}
                aria-label={tNow("Geselecteerd talent exporteren als PDF")}
                disabled={reportLoading || reportError}
                onClick={() => exportReportPdf(reportData, "selected-candidates-report")}
                style={{
                  color: "white",

                  border: "0.125em solid red",
                  fontSize: "1.125em",
                  backgroundColor: "red",
                  padding: "0.125em",
                }}
              >PDF</Button>
            </Tooltip>
            &nbsp;&nbsp;
            <Tooltip title={"Generate XL"}>
              <Button
                icon={<FileExcelOutlined />}
                aria-label={tNow("Geselecteerd talent exporteren als Excel")}
                disabled={reportLoading || reportError}
                onClick={() => exportReportExcel(reportData, "selected-candidates-report")}
                style={{
                  color: "white",
                  border: "0.125em solid green",
                  fontSize: "1.125em",
                  // padding: "0.4375em",
                  backgroundColor: "green",
                }}
              >Excel</Button>
            </Tooltip>
            &nbsp;&nbsp;
            <Tooltip title={"Generate CSV"}>
              <Button
                icon={<FileTextOutlined />}
                aria-label={tNow("Geselecteerd talent exporteren als CSV")}
                disabled={reportLoading || reportError}
                onClick={() => exportReportCsv(reportData, "selected-candidates-report")}
                style={{
                  color: "white",
                  border: "0.125em solid green",
                  fontSize: "1.125em",
                  // padding: "0.4375em",
                  backgroundColor: "blue",
                }}
              >CSV</Button>
            </Tooltip>
          </FlexContainer>
        </PDFPreviewTable>
      </FlexContainer>
    );
  }
}
const mapStateToProps = ({ auth, report, contact, dashboard }) => ({
  user: auth.userDetails,
  role: auth.userDetails.role,
  recruiterId:auth.userDetails.userId,
  userId: auth.userDetails.userId,
  fetchingMyViewReport: report.fetchingMyViewReport,
  fetchingSalesReports: report.fetchingSalesReports,
  fetchingMyViewReportError: report.fetchingMyViewReportError,
  fetchingSalesReportsError: report.fetchingSalesReportsError,
  startDate: report.startDate,
  myViewReportData: report.myViewReportData,
  reportsSales:report.reportsSales,
  endDate: report.endDate,
  myViewReportSelectedData: report.myViewReportSelectedData,
  selectedReportsSales:report.selectedReportsSales,
  fetchingMyViewReportSelected: report.fetchingMyViewReportSelected,
  fetchingSalesSelectedReports: report.fetchingSalesSelectedReports,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      myViewReport,
      getSalesReports
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(Selected);
const PDFPreviewTable = styled.div`
  width: 100%;
`;
