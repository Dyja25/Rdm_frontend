import PageHeader from "../../../Components/UI/Patterns/PageHeader";
import { lazy, Suspense, useState } from "react";
import "../../../Components/UI/Elements/MainWrapper.jsx";
import "../../../Components/Placeholder";
import { FlexContainer } from "../../../Components/UI/Layout";
import RecruitmentActionRight from "./RecruitmentActionRight";

import {
   getProcessForRecruit,
    dataClear,
    // enableRecruitmentAdvance,
} from "../SettingsAction";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
// import Template from "../../Template/Template"
 import RecruitmentTab from "./Child/RecruitmentTab/RecruitmentTab";
import "../SettingsAction";
// import RecruitTab from "../../Rules/Child/RulesTab/RecruitPro/RecruitTab";
import SeachTab from "./Child/RecruitmentTab/SearchTab";
import IndeedForm from "./Child/Indeed/IndeedTab";
import "../Library/Library";
import Commission from "./Child/Commission/Commission";
// import ReportScheduler from "./Child/ReportScheduler/ReportScheduler";
// import ThirdPartyAccess from "./Child/ThirdPartyAccess/ThirdPartyAccess";
import Access from "./Child/Access/Access";
import ComplianceForm from "./Child/Compliance/ComplianceForm";
import SkillsTab from "../Library/SkillsTab";
import { FormattedMessage } from "react-intl";
import { tNow } from "../../../Language/useT";
const RecruitmentActionLeft = lazy(() => import("./RecruitmentActionLeft"));

function Recruitment(props) {
  const name = [
    {
      // rulesName: "Workflow",
      rulesName: <FormattedMessage
                 id="app.workflow"
                defaultMessage="Workflow"
              />,
      ruleId: "1",
      component: <RecruitmentTab />,
    },
    // {
    //   rulesName: "Template",
    //   ruleId: "4",
    //   component: <Template />,
    // },
    // {
    //   rulesName: "Automation",
    //   ruleId: "2",
    //   component: <RecruitTab />,
    // },
    {
      // rulesName: "Search",
       rulesName: <FormattedMessage
                 id="app.search"
                defaultMessage="Search"
              />,
      ruleId: "3",
      component: <SeachTab />,
    },
    {
      // rulesName: "Sourcing",
       rulesName: <FormattedMessage
                 id="app.sourcing"
                defaultMessage="Sourcing"
              />,
      ruleId: "5",
      component: <IndeedForm />,
    },
    {
      // rulesName: "Skills and Certifications",
       rulesName: <FormattedMessage
                 id="app.skillsCertifications"
                defaultMessage="Skills and Certifications"
              />,
      ruleId: "6",
      component: <SkillsTab/>,

    },
    // {
    //   rulesName: "Report Scheduler",
    //   ruleId: "8",
    //   component: <ReportScheduler />,
    // },

    // {
    //   rulesName: "Engagement",
    //   ruleId: "9",
    //   component: <ThirdPartyAccess />,
    // },

    {
      // rulesName: "Access",
       rulesName: <FormattedMessage
                 id="app.access"
                defaultMessage="Access"
              />,
      ruleId: "12",
      component: <Access />,
    },

    {
      // rulesName: "Compliance",
       rulesName: <FormattedMessage
                 id="app.compliance"
                defaultMessage="Compliance"
              />,
      ruleId: "13",
      component: <ComplianceForm />,
    },
    {
      // rulesName: "Commission",
      rulesName: <FormattedMessage
                 id="app.commission"
                defaultMessage="Commission"
              />,
      ruleId: "7",
      component: <Commission/>,
    },
     ];
  const [rules, setRules] = useState(name);
  const [currentRulesOpen, setCurrentRulesOpen] = useState(name[0]);
  const [recruitProAdvance, setRecruitProAdvance] = useState(
  props.advanceRecruitmentInd
  );
  const handleRuleClick = (item) => {
    setCurrentRulesOpen(item);
    props.dataClear();
  };
  // function handleRecruitProAdvance(checked) {
  //   props.enableRecruitmentAdvance(props.recruitmentDetailsId);
  // }
  // useEffect(() => {
  //   setRecruitProAdvance(props.advanceRecruitInd);
  // }, [props.advanceRecruitInd]);
  //gfgfghvfghvf

  return (
    <section className="rdm-admin-page">
      <PageHeader title={tNow("Recruitmentconfiguratie")} subtitle={tNow("Beheer workflows, sourcing, skills, toegang en compliance.")} />
      <FlexContainer className="rdm-split-settings">
        <Suspense fallback={"Loading..."}>
          <FlexContainer className="rdm-split-settings-grid" flexWrap="no-wrap" style={{ width: "100%" }}>
            <div className="rdm-split-settings-nav">
              <RecruitmentActionLeft
                handleRuleClick={handleRuleClick}
                rules={rules}
                currentRulesOpen={currentRulesOpen}
                // recruitProAdvance={recruitProAdvance}
                // handleRecruitProAdvance={handleRecruitProAdvance}
              />
            </div>
            <div className="rdm-split-settings-content">
              <RecruitmentActionRight current={currentRulesOpen} />
            </div>
          </FlexContainer>
        </Suspense>
      </FlexContainer>
      {/* )} */}
    </section>
  );
}
const mapStateToProps = ({ settings, auth }) => ({
  recruitmentDetailsId:
    auth.userDetails && auth.userDetails.recruitmentDetailsId,
    organizationId: auth.userDetails && auth.userDetails.organizationId,
  advanceRecruitInd:
    auth.userDetails &&
    auth.userDetails.metaData &&
    auth.userDetails.metaData.advanceRecruitInd,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
       getProcessForRecruit,
         dataClear,
        //  enableRecruitmentAdvance
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(Recruitment);
