import "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { handleChooserModal, setPlannerDate } from "../PlannerAction";
import "antd/lib/icon";
import { FlexContainer } from "../../../Components/UI/Layout";
import "../../../Components/UI/Elements/TextInput.jsx";
import PlannerSharedForm from "./PlannerSharedForm.jsx";
import { StyledSelect } from "../../../Components/UI/Antd";


import { tNow } from "../../../Language/useT";
const Option = StyledSelect.Option;

const PlannerActionRight = (props) => {
  return (
    <FlexContainer className="rdm-planner-actions" alignItems="center">
       <Button aria-pressed={props.showFullDay} onClick={props.onToggleHours}>
         {props.showFullDay ? tNow("24 uur") : "08:00–18:00"}
       </Button>
       <PlannerSharedForm/>
       <Button type="primary" icon={<PlusOutlined />} onClick={() => { const start = dayjs().startOf("hour").add(1, "hour"); props.setPlannerDate({ start: start.toDate(), end: start.add(1, "hour").toDate() }); props.handleChooserModal(true); }}>{tNow("Nieuw agenda-item")}</Button>
      &nbsp;
        {/* <Button
          type="primary"
          default
          // href={`${base_url}/excel/export/user/candidate/${userId}`}
        >
          {tNow("Exporteren")}
        </Button>
        &nbsp;
        <Tooltip placement="left" title={tNow("Aanmaken")}>
          <Button
            type="primary"
            ghost
            onClick={() => handleCandidateModal(true)}
          >
            Add
          </Button>
        </Tooltip> */}
      {/* <span style={{ marginRight: "0.3125em" }}>
        <Button type="primary" onClick={() => props.handleCallModal(true)}>
          <Icon type="plus" />
          {tNow("Gesprek")}
        </Button>
      </span>
      <span style={{ marginRight: "0.3125em" }}>
        <Button type="primary" onClick={() => props.handleEventModal(true)}>
          <Icon type="plus" />
          {tNow("Afspraak")}
        </Button>
      </span>
      <span>
        <Button type="primary" onClick={() => props.handleTaskModal(true)}>
          <Icon type="plus" />
          {tNow("Taak")}
        </Button>
      </span> */}

      {/* {props.userType === "ADMIN" && (
         props.subscriptionType === "PROFESSIONALPLUS" && ( */}
      {/* <>
        <PlannerShareForm />
      </> */}

      &nbsp;
    </FlexContainer>
  );
};

const mapStateToProps = ({ auth }) => ({
  // userType: auth.userDetails && auth.userDetails.userType,
  userType: auth.userDetails,


});
const mapDispatchToProps = (dispatch) => bindActionCreators({ handleChooserModal, setPlannerDate }, dispatch);
export default connect(mapStateToProps, mapDispatchToProps)(PlannerActionRight);
