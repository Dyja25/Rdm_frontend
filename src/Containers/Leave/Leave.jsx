import PageHeader from "../../Components/UI/Patterns/PageHeader";
import { Component, lazy, Suspense } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { Spin } from "antd";
import { getleaveLeftSideDetails } from "./LeavesAction";
import { tNow } from "../../Language/useT";
const LeaveJumpstart = lazy(() => import("./Child/JumpStartBoxes/LeaveJumpstart.jsx"));
const LeaveDetailRight = lazy(() => import("./Child/LeaveDetailRight.jsx"));

class Leave extends Component {
  componentDidMount() {
    const {
      user: { userId },
      getleaveLeftSideDetails,
    } = this.props;
    getleaveLeftSideDetails(userId);
  }
  render() {
    return (
      <section className="rdm-leave-page">
        <PageHeader title={tNow("Verlof")} subtitle={tNow("Bekijk je saldo, aanvragen en openstaande goedkeuringen.")} />
        <Suspense fallback={<Spin />}>
          <LeaveJumpstart leaveFetching={this.props.leaveFetching} />
          <LeaveDetailRight />
        </Suspense>
      </section>
    );
  }
}

const mapStateToProps = ({ auth, leave }) => ({
  user: auth.userDetails,
  leaveFetching: leave.leaveFetching,
});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators({ getleaveLeftSideDetails }, dispatch);

export default connect(mapStateToProps, mapDispatchToProps)(Leave);
