import React from "react";
import { Switch, Popconfirm, message } from "antd";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
// import { handleLeadsConvertModal } from "../../LeadsAction";

import { getEmployeelist, suspendEmployee,suspendStatus } from "../../EmployeeAction";

import { tNow } from "../../../../Language/useT";
function SuspendEmployee(props) {
  const [assignedIndicator, setAssignedIndicator] = React.useState(false);
  const [toggle, setToggle] = React.useState(props.suspendInd)

console.log(props.employeeId)

  function handleToggleClick() {
     setAssignedIndicator(!assignedIndicator);
    if (props.suspendInd){
      props.suspendStatus(
        {
          employeeId: props.employeeId,
          userId: props.userId,
        },
        handleCallback,
        props.employeeId,
      );
    
  }else{
    props.suspendEmployee(
      {
        employeeId: props.employeeId,
        userId: props.userId,
        // suspendInd:props.suspendInd? false:true,
      },
      handleCallback,
      props.employeeId,
    );
  
  }
}



  function handleCallback(a, b, c) {
    // debugger;
    if (a === "success") {
      // debugger;
      if (c === false) {
        // debugger;
        message.info(b);
        setAssignedIndicator(false);
        props.getEmployeelist(props.employeeId);
      } else {
        // debugger;
        message.success(tNow("Inloggen voor deze gebruiker is uitgeschakeld."));
        props.getEmployeelist(props.employeeId);
      }
    } else {
      // debugger;
      message.error(tNow("Er ging iets mis."));
    }
  }
  function handleCancel() {
    if (props.suspendInd) {
        setToggle(true);
    } else {
        setToggle(false);
    }
}

  return (
    <>
      <div>
        <Popconfirm
          title={tNow("Inlogstatus wijzigen?")}
          onConfirm={() => handleToggleClick()}
          onCancel={handleCancel}
          okText={tNow("OK")}
          cancelText={tNow("Annuleren")}
        >
          <Switch
            checked={props.suspendInd || toggle}
            isLoading={true}
            checkedChildren="Yes"
            unCheckedChildren="No"
          />
        </Popconfirm>
      </div>
    </>
  );
}

const mapStateToProps = ({ auth, employee }) => ({
  suspendedEmployees: employee.suspendedEmployees,
  userId: auth.userDetails.userId,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      suspendEmployee,
      getEmployeelist,
      suspendStatus
    },
    dispatch
  );
export default connect(mapStateToProps, mapDispatchToProps)(SuspendEmployee);
