import React from "react";
import { bindActionCreators } from "redux";
import { connect } from "react-redux";
import { FormattedMessage } from "react-intl";
import { Tag } from "antd";
import { StyledSelect, StyledRangePicker } from "../../../Components/UI/Antd";
import dayjs from "dayjs";
import {
  setSelectedReportType,
  setSelectedTimeIntervalReport,
  setReportViewType,
  setTimeRangeReport,
  setSubSelectedReportType,
} from "../ReportAction";
import { TimeInterval } from "../../../Utils";
import { FlexContainer } from "../../../Components/UI/Layout";
import { tNow } from "../../../Language/useT";
const Option = StyledSelect.Option;
class ReportActionLeft extends React.Component {
  render() {
    const {
      reportTypes,
      reportType,
      selectedReportType,
      dateRangeList,
      reportViewType,
      setReportViewType,
      setTimeRangeReport,
      setSelectedReportType,
      setSelectedTimeIntervalReport,
      role,
      user,
      selectedSubReportType,
      reportOpportunitySubTypes,
      reportRequirementSubTypes,
      setSubSelectedReportType,
      reportTaskSubTypes,
      reportMileageSubTypes,
    } = this.props;
    const creationDate = user.creationDate;
    console.log(selectedSubReportType)
    return (
      <>
        <div >
          <FlexContainer className="rdm-report-controls" justifyContent="space-between">
            {reportViewType === "ME" ? (
              <StyledSelect
                showSearch
                width={"20%"}                
                placeholder={tNow("Kies een rapport")}
                onChange={(type) => setSelectedReportType(type)}
                defaultValue={selectedReportType === "Select Report" ? undefined : selectedReportType}
                filterOption={(input, option) =>
                  option.props.children
                    .toLowerCase()
                    .indexOf(input.toLowerCase()) >= 0
                }
              >
                {reportTypes.map((option, i) => (
                  <Option key={i} value={option}>
                    {tNow({ Requirements: "Vacatures", Selected: "Geselecteerd talent" }[option] || option)}
                  </Option>
                ))}
              </StyledSelect>
            ) : (
              <StyledSelect
                showSearch
                width={"20%"}               
                placeholder={tNow("Kies een rapport")}
                onChange={(type) => setSelectedReportType(type)}
                defaultValue={selectedReportType === "Select Report" ? undefined : selectedReportType}
                filterOption={(input, option) =>
                  option.props.children
                    .toLowerCase()
                    .indexOf(input.toLowerCase()) >= 0
                }
              >
                {reportType.map((option, i) => (
                  <Option key={i} value={option}>
                    {tNow({ Requirements: "Vacatures", Selected: "Geselecteerd talent" }[option] || option)}
                  </Option>
                ))}
              </StyledSelect>
            )}
           
            {/* <div style={{ marginLeft: "0.31em" }}></div> */}
            <div className="rdm-report-intervals" style={{ width: user.department==="MANAGEMENT" ? "41%" : "50%" }}>
              <TimeInterval
                times={dateRangeList}
                handleClick={setSelectedTimeIntervalReport}
              />
            </div>
            <div className="rdm-report-range" style={{ width: "30%" }}>
              <StyledRangePicker
                // style={{ marginLeft: 8, marginRight: 8 }}
                // disabled={subscriptionType !== "PROFESSIONAL"}
                allowClear={false}
                placeholder={[tNow("Begindatum"), tNow("Einddatum")]}
                onChange={(range) => {
                  if (range?.[0]?.isValid() && range?.[1]?.isValid()) {
                    setTimeRangeReport(range[0].startOf("day"), range[1].endOf("day"));
                  }
                }}
                disabledDate={(date) =>
                  dayjs(date).isBefore(creationDate) ||
                  dayjs(date).isAfter(dayjs())
                }
              />

            </div>

            {user.department === "Management" && (
              <>
                <div className="rdm-report-view-option" style={{ width: "6%" }}>
                  <Tag
                    color={reportViewType === "ME" ? "	#FFA500" : "orange"}
                    style={{
                      cursor: "pointer",
                      fontWeight: reportViewType === "ME" ? "bold" : null,
                      textAlign: "center",
                      borderColor: "orange",
                    }}
                    onClick={() => setReportViewType("ME")}
                  >
                    {/* My View */}
                  <FormattedMessage id="app.myview" defaultMessage=" My View"/>
                  </Tag>
                </div>
                <div className="rdm-report-view-option" style={{ width: "7%" }}>
                  <Tag
                    color={reportViewType === "ALL" ? "#FFA500" : "orange"}
                    style={{
                      cursor: "pointer",
                      fontWeight: reportViewType === "ALL" ? "bold" : null,
                      textAlign: "center",
                      // color: "orange",
                      borderColor: "orange",
                    }}
                    onClick={() => setReportViewType("ALL")}
                  >
                    {/* Organization */}
                    <FormattedMessage
                      id="app.organization"
                      defaultMessage="Organization"
                    />
                  </Tag>
                </div>
              </>
            )}
          </FlexContainer>
        </div>
      </>
    );
  }
}
const mapStateToProps = ({ report, auth }) => ({
  reportTypes: report.reportTypes,
  role: auth.userDetails.role,
  user: auth.userDetails,
  reportType: report.reportType,
  dateRangeList: report.dateRangeList,
  reportViewType: report.reportViewType,
  selectedReportType: report.selectedReportType,
  selectedSubReportType: report.selectedSubReportType,
  reportOpportunitySubTypes: report.reportOpportunitySubTypes,
  reportRequirementSubTypes: report.reportRequirementSubTypes,
  reportMileageSubTypes: report.reportMileageSubTypes,
  reportTaskSubTypes: report.reportTaskSubTypes,
});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      setSelectedReportType,
      setSelectedTimeIntervalReport,
      setReportViewType,
      setTimeRangeReport,
      setSubSelectedReportType,
    },
    dispatch
  );
export default connect(mapStateToProps, mapDispatchToProps)(ReportActionLeft);
