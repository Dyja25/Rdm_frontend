import { useEffect, useState } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
// import { getEmailCredentials } from "../../../../../Settings/Email/EmailAction";
import { StyledTable } from "../../../../Components/UI/Antd";
import "../../../../Components/Placeholder";
import { Button, Tooltip } from "antd";
import { getLeaveListRangeByUserId,
updateLeaves,
setEditLeave,
handleUpdateLeaveModal} from "../../LeavesAction";
import UpdateLeavesModal from "./UpdateLeavesModal";
import "../../LeavesReducer";
import BorderColorIcon from '@mui/icons-material/BorderColor';
import StatusTag from "../../../../Components/UI/Patterns/StatusTag";

const LEAVE_STATUS = {
  Approved: { color: "success", id: "app.approved", label: tNow("Goedgekeurd") },
  Rejected: { color: "error", id: "app.rejected", label: tNow("Afgewezen") },
  Pending: { color: "warning", id: "app.pending", label: tNow("In behandeling") },
};
// import { handleBankModal } from "../../../../ProfileAction";
// import AddBankModal from "./AddBankModal";
// import UpdateBankModal from "../../ProfileBoost/Bank/UpdateBankModal";
// import { handleUpdateBankModal, setEditBank } from "../../../../ProfileAction";
// import { getBankDetails } from "../../../../ProfileAction";
// import EditEmailForm from "../../../../../Settings/Email/Child/EditEmailForm"
import dayjs from "dayjs";
import APIFailed from "../../../../Helpers/ErrorBoundary/APIFailed";
import { FormattedMessage } from "react-intl";

import { tNow } from "../../../../Language/useT";
function LeaveTable(props) {
  // constructor(props) {
  //     super(props);
  //     this.state = {

  //         educationModalVisible: false
  //         // data:this.props.processTask
  //     };
  // }
  // handleEducationModalVisible = () =>
  //     this.setState({ educationModalVisible: !this.state.educationModalVisible });
 
  useEffect(() => {
    props.getLeaveListRangeByUserId(props.userId);
   
  }, []);

  const [currentLeaveId, setCurrentLeaveId] = useState("");

   function handleSetCurrentLeaveId(leaveId) {
    setCurrentLeaveId(leaveId);
    console.log(leaveId);
  }
 
    const {
      leaveListRangeByUserId,
      fetchingLeaveListRangeByUserId,
      fetchingLeaveListRangeByUserIdError,
      handleUpdateLeaveModal,
      updateLeaveModal,
      
      // fetchingBankDetails,
      // bank,
      // handleUpdateBankModal,
      // updateBankModal,
      // setEditBank,
    } = props;
    const columns = [
      {
        //title: tNow("Status"),
        title: <FormattedMessage id="app.status" defaultMessage="Status" />,
        dataIndex: "status",
        width: 140,
        render: (name, item) => <StatusTag options={LEAVE_STATUS} value={item.status} />,
      },
      {
        // title: tNow("Startdatum"),
        title:<FormattedMessage id="app.startdate" defaultMessage="Start Date" />,
        dataIndex: "startDate",
        render: (name, item, i) => {
          return <span>{dayjs(item.startDate).format("LL")}</span>;
        },
      },
      {
        // title: tNow("Einddatum"),
        title:<FormattedMessage id="app.enddate" defaultMessage="End Date" />,
        dataIndex: "endDate",
        render: (name, item, i) => {
          return <span>{dayjs(item.endDate).format("LL")}</span>;
        },
      },
      {
           title:<FormattedMessage id="app.cover" defaultMessage="Cover" />,
        dataIndex: "coverDetails",
      },

      // {
      //     title: tNow("Status"),
      //     dataIndex: "status",
      // },
      {
        title: "",
        dataIndex: "documentId",
        width: 64,
        render: (name, item) => (
          <Tooltip title={tNow("Bewerken")}>
            <Button
              type="text"
              size="small"
              aria-label={tNow("Verlofaanvraag bewerken")}
              icon={<BorderColorIcon fontSize="small" />}
              onClick={() => {
                props.setEditLeave(item);
                handleUpdateLeaveModal(true);
                handleSetCurrentLeaveId(item.leaveId);
              }}
            />
          </Tooltip>
        ),
      },
    ];

    if (fetchingLeaveListRangeByUserIdError) {
      return <APIFailed />;
    }
    return (
      <>
        {/* {emailCredential && ( */}
        <StyledTable
          columns={columns}
          dataSource={leaveListRangeByUserId}
          Loading={
            fetchingLeaveListRangeByUserId ||
            fetchingLeaveListRangeByUserIdError
          }
          rowKey="leaveId"
          scroll={{ x: 640 }}
          pagination={false}
          expandedRowRender={(record) => {
            return (
              <>
                <p>{record.reason || "Geen reden opgegeven."}</p>
              </>
            );
          }}
        />
        <UpdateLeavesModal
        leaveId={currentLeaveId}
        updateLeaveModal={updateLeaveModal}
        handleUpdateLeaveModal={handleUpdateLeaveModal}
        handleSetCurrentLeaveId={handleSetCurrentLeaveId}
        />
      </>
    );
  }


const mapStateToProps = ({ leave, auth }) => ({
  userId: auth.userDetails.userId,
  fetchingLeaveListRangeByUserId: leave.fetchingLeaveListRangeByUserId,
  fetchingLeaveListRangeByUserIdError:
    leave.fetchingLeaveListRangeByUserIdError,
  leaveListRangeByUserId: leave.leaveListRangeByUserId,
  // fetchingBankDetails: profile.fetchingBankDetails,
  updateLeaveModal:leave.updateLeaveModal,
  // updateBankModal: profile.updateBankModal,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      getLeaveListRangeByUserId,
      // getBankDetails,
      // handleUpdateBankModal,
      // setEditBank,
      updateLeaves,
      setEditLeave,
      handleUpdateLeaveModal,
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(LeaveTable);
