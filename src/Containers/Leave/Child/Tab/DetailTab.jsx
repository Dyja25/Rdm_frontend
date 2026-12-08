import { lazy, Suspense } from "react";
import { Button, Spin } from "antd";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { FormattedMessage } from "react-intl";
import { handleLeavesModal } from "../../LeavesAction";
import AddLeavesModal from "./AddLeavesModal";
const LeaveTable = lazy(() => import("./LeaveTable"));

function DetailTab({ handleLeavesModal, addLeaveModal }) {
  return (
    <>
      <section className="rdm-panel">
        <div className="rdm-panel-header">
          <div>
            <h2><FormattedMessage id="app.leavedetails" defaultMessage="Leave Details" /></h2>
            <p>Je aanvragen met periode, vervanging en status. Klap een rij open voor de reden.</p>
          </div>
          <Button type="primary" onClick={() => handleLeavesModal(true)}>
            <FormattedMessage id="app.applyleave" defaultMessage="Apply for leave" />
          </Button>
        </div>
        <Suspense fallback={<Spin />}>
          <LeaveTable />
        </Suspense>
      </section>
      <AddLeavesModal handleLeavesModal={handleLeavesModal} addLeaveModal={addLeaveModal} />
    </>
  );
}
const mapStateToProps = ({ leave }) => ({
  addLeaveModal: leave.addLeaveModal,
});
const mapDispatchToProps = (dispatch) => bindActionCreators({ handleLeavesModal }, dispatch);

export default connect(mapStateToProps, mapDispatchToProps)(DetailTab);
