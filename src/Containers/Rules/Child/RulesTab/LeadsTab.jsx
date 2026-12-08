import "react";
import { StyledTabs } from "../../../../Components/UI/Antd";
import LeadsForm from "./LeadsForm";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { getLeavesDetails } from "../../../Settings/SettingsAction";

const TabPane = StyledTabs.TabPane;

function LeadsTab(props) {
  
  return (
    <>
      <>
        {/* <StyledTabs defaultActiveKey="1" type="card"> */}
        {/* <TabPane tab={`Distribution`} key="1"> */}
        <LeadsForm leadsData={props.leadsData} />
        {/* </TabPane> */}
        {/* <TabPane tab={`Aging`} key="2">
            <LeadsForm leadsData={props.leadsData} />
          </TabPane> */}
        {/* </StyledTabs> */}
      </>
    </>
  );
}

const mapStateToProps = ({ settings }) => ({ leadsData: settings.leadsData });

const mapDispatchToProps = (dispatch) =>
  bindActionCreators({ getLeavesDetails }, dispatch);

export default connect(mapStateToProps, mapDispatchToProps)(LeadsTab);
