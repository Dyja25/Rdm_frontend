import PageHeader from "../../Components/UI/Patterns/PageHeader";
import "react";
import { Tabs } from "antd";
import "./Child/RulesTab/ApprovalTab.jsx";
import "./Child/RulesTab/RulesTab.jsx";
import "./Child/RulesTab/ExclasionTab.jsx";
import LeadsTab from "./Child/RulesTab/LeadsTab.jsx";
import MileageTab from "./Child/RulesTab/MileageTab.jsx";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { getLeavesDetails } from "../Settings/SettingsAction";
import { FormattedMessage } from "react-intl";

import { tNow } from "../../Language/useT";
const name = [
  {
    // rulesName: "Leaves",
     rulesName:  <FormattedMessage
                            id="app.leaves"
                            defaultMessage="Leaves"
                          />,
    ruleId: "1",
    component: <LeadsTab />,
  },
  {
    // rulesName: "Mileage",
       rulesName:  <FormattedMessage
                            id="app.mileage"
                            defaultMessage="Mileage"
                          />,
    ruleId: "2",
    component: <MileageTab />,
  },
  // {
  //   rulesName: "Approval",
  //   ruleId: "3",
  //   component: <ApprovalTab />,
  // },
  // {
  //   rulesName: "Escalation",
  //   ruleId: "4",
  //   component: <ExclasionTab />,
  // },
];
function Rules(props) {
  

  return (
    <section className="rdm-admin-page">
      <PageHeader title={tNow("Regels")} subtitle={tNow("Beheer verlof- en kilometerregels voor de organisatie.")} />
      <div className="rdm-panel">
        <div className="rdm-panel-header">
          <div>
            <h2>{tNow("Organisatieregels")}</h2>
            <p>{tNow("Deze waarden gelden voor alle medewerkers en worden gebruikt bij verlofsaldo en kilometerdeclaraties.")}</p>
          </div>
        </div>
        <Tabs items={name.map((rule) => ({ key: rule.ruleId, label: rule.rulesName, children: rule.component }))} />
      </div>
    </section>
  );
}

const mapStateToProps = ({ settings }) => ({
  leadsData: settings.leadsData,
  mileageData: settings.mileageData,
 });

const mapDispatchToProps = (dispatch) =>
  bindActionCreators({
    getLeavesDetails,
    // getMileageDetails
  }, dispatch);

export default connect(mapStateToProps, mapDispatchToProps)(Rules);
