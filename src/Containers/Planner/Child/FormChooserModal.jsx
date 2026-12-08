import React from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { FormattedMessage } from "react-intl";
import { StyledModal } from "../../../Components/UI/Antd";
import { FlexContainer } from "../../../Components/UI/Layout";

import { handleChooserModal } from "../PlannerAction";
import PlannerTab from "./PlannerTab.jsx";

import { tNow } from "../../../Language/useT";
class FormChooserModal extends React.Component {
  render() {
    const {
      chooserModal,
      handleChooserModal,
      handleCallModal,
      handleEventModal,
      handleTaskModal,
    } = this.props;
    return (
      <>
        <StyledModal
          //    title={tNow("Plannen")}

          title={<FormattedMessage
            id="app.schedule"
            defaultMessage="Schedule"
          />}
          open={chooserModal}
          className="rdm-workflow-modal rdm-planner-modal"
          width={"min(960px, calc(100vw - 24px))"}
          style={{ top: 20 }}
          maskClosable={false}
          destroyOnClose
          onCancel={() => handleChooserModal(false)}
          footer={null}
        >
          <FlexContainer alignItems="center" justifyContent="space-evenly">
            <PlannerTab />
          </FlexContainer>
        </StyledModal>
      </>
    );
  }
}

const mapStateToProps = ({ call, event, task, planner, leave }) => ({
  chooserModal: planner.chooserModal,
  callModal: call.callModal,
  eventModal: event.eventModal,
  taskModal: task.taskModal,
  leaveModal: leave.leaveModal
});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      handleChooserModal,
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(FormChooserModal);
