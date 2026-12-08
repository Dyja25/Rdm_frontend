import { useEffect, useState } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { Switch, Popconfirm } from "antd";
import "../../Components/UI/Layout";
import { getPermissions, addingPermissions } from "./PermissionsAction";
import "../../Components/UI/Elements/StyledLabel.jsx";
import "../../Components/UI/Elements/Spacer.jsx";
import { FormattedMessage } from "react-intl";
import { tNow } from "../../Language/useT";
// import PermissionForm from "./PermissionForm";

function PermissionsDetailsLeft(props) {

  const { candidateShareInd } = props.permissionsData;
  console.log(candidateShareInd);
  const [candidateInd, setCandidateInd] = useState(candidateShareInd);
  useEffect(() => {
    props.getPermissions(props.userId);
  }, []);
  function handleCandidateClick(checked) {
    console.log(candidateShareInd);
    if (candidateShareInd) {
      //disable url
      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        candidateShareInd: candidateShareInd ? false : true,
      }, props.userId);
      setCandidateInd(candidateShareInd ? false : true);
    } else {

      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        candidateShareInd: candidateShareInd ? false : true,
      }, props.userId);
      setCandidateInd(candidateShareInd ? false : true);
    }

  }
  function handleCancel() {
    if (candidateShareInd) {
      setCandidateInd(true);
    } else {
      setCandidateInd(false);
    }
  }


  const { plannerShareInd } = props.permissionsData;
  console.log(plannerShareInd);
  const [plannerInd, setPlannerInd] = useState(plannerShareInd);
  function handlePlannerClick(checked) {
    console.log(plannerShareInd);
    if (plannerShareInd) {
      //disable url
      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        plannerShareInd: plannerShareInd ? false : true,
      }, props.userId);
      setPlannerInd(plannerShareInd ? false : true);
    } else {

      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        plannerShareInd: plannerShareInd ? false : true,
      }, props.userId);
      setPlannerInd(plannerShareInd ? false : true);
    }

    //check if from backend we got candidate value true then add condition like if tru then call disable url else enable url
  }
  function handlePlannerCancel() {
    if (plannerShareInd) {
      setPlannerInd(true);
    } else {
      setPlannerInd(false);
    }
  }


  const { contactInd } = props.permissionsData;
  console.log(contactInd);
  const [contactToggleInd, setContactToggleInd] = useState(contactInd);
  function handleContactClick(checked) {
    console.log(contactInd);
    if (contactInd) {
      //disable url
      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        contactInd: contactInd ? false : true,
      }, props.userId);
      setContactToggleInd(contactInd ? false : true);
    } else {

      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        contactInd: contactInd ? false : true,
      }, props.userId);
      setContactToggleInd(contactInd ? false : true);
    }

    //check if from backend we got candidate value true then add condition like if tru then call disable url else enable url
  }
  function handleContactCancel() {
    if (contactInd) {
      setContactToggleInd(true);
    } else {
      setContactToggleInd(false);
    }
  }


  const { partnerInd } = props.permissionsData;
  console.log(partnerInd);
  const [partnerToggleInd, setPartnerToggleInd] = useState(partnerInd);
  function handlePartnerClick(checked) {
    console.log(partnerInd);
    if (partnerInd) {
      //disable url
      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        partnerInd: partnerInd ? false : true,
      }, props.userId);
      setPartnerToggleInd(partnerInd ? false : true);
    } else {

      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        partnerInd: partnerInd ? false : true,
      }, props.userId);
      setPartnerToggleInd(partnerInd ? false : true);
    }

    //check if from backend we got candidate value true then add condition like if tru then call disable url else enable url
  }
  function handlePartnerCancel() {
    if (partnerInd) {
      setPartnerToggleInd(true);
    } else {
      setPartnerToggleInd(false);
    }
  }


  const { partnerContactInd } = props.permissionsData;
  console.log(partnerContactInd);
  const [partnerContactToggleInd, setPartnerContactToggleInd] = useState(partnerContactInd);
  function handlePartnerContactClick(checked) {
    console.log(partnerContactInd);
    if (partnerContactInd) {
      //disable url
      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        partnerContactInd: partnerContactInd ? false : true,
      }, props.userId);
      setPartnerContactToggleInd(partnerContactInd ? false : true);
    } else {

      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        partnerContactInd: partnerContactInd ? false : true,
      }, props.userId);
      setPartnerContactToggleInd(partnerContactInd ? false : true);
    }

    //check if from backend we got candidate value true then add condition like if tru then call disable url else enable url
  }
  function handlePartnerContactCancel() {
    if (partnerContactInd) {
      setPartnerContactToggleInd(true);
    } else {
      setPartnerContactToggleInd(false);
    }
  }


  const { customerInd } = props.permissionsData;
  console.log(customerInd);
  const [customerToggleInd, setCustomerToggleInd] = useState(customerInd);
  function handleCustomerClick(checked) {
    console.log(customerInd);
    if (customerInd) {
      //disable url
      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        customerInd: customerInd ? false : true,
      }, props.userId);
      setCustomerToggleInd(customerInd ? false : true);
    } else {

      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        customerInd: customerInd ? false : true,
      }, props.userId);
      setCustomerToggleInd(customerInd ? false : true);
    }

    //check if from backend we got candidate value true then add condition like if tru then call disable url else enable url
  }
  function handleCustomerCancel() {
    if (customerInd) {
      setCustomerToggleInd(true);
    } else {
      setCustomerToggleInd(false);
    }
  }



  const { opportunityInd } = props.permissionsData;
  console.log(opportunityInd);
  const [opportunityToggleInd, setOpportunityToggleInd] = useState(opportunityInd);
  function handleOpportunityClick(checked) {
    console.log(opportunityInd);
    if (opportunityInd) {
      //disable url
      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        opportunityInd: opportunityInd ? false : true,
      }, props.userId);
      setOpportunityToggleInd(opportunityInd ? false : true);
    } else {

      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        opportunityInd: opportunityInd ? false : true,
      }, props.userId);
      setOpportunityToggleInd(opportunityInd ? false : true);
    }

    //check if from backend we got candidate value true then add condition like if tru then call disable url else enable url
  }
  function handleOpportunityCancel() {
    if (opportunityInd) {
      setOpportunityToggleInd(true);
    } else {
      setOpportunityToggleInd(false);
    }
  }


  const { callInd } = props.permissionsData;
  console.log(callInd);
  const [callToggleInd, setCallToggleInd] = useState(callInd);
  function handleCallClick(checked) {
    console.log(callInd);
    if (callInd) {
      //disable url
      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        callInd: callInd ? false : true,
      }, props.userId);
      setCallToggleInd(callInd ? false : true);
    } else {

      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        callInd: callInd ? false : true,
      }, props.userId);
      setCallToggleInd(callInd ? false : true);
    }

    //check if from backend we got candidate value true then add condition like if tru then call disable url else enable url
  }
  function handleCallCancel() {
    if (callInd) {
      setCallToggleInd(true);
    } else {
      setCallToggleInd(false);
    }
   }


  const { eventInd } = props.permissionsData;
  console.log(eventInd);
  const [eventToggleInd, setEventToggleInd] = useState(eventInd);
  function handleEventClick(checked) {
    console.log(eventInd);
    if (eventInd) {
      //disable url
      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        eventInd: eventInd ? false : true,
      }, props.userId);
      setEventToggleInd(eventInd ? false : true);
    } else {

      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        eventInd: eventInd ? false : true,
      }, props.userId);
      setEventToggleInd(eventInd ? false : true);
    }

    //check if from backend we got candidate value true then add condition like if tru then call disable url else enable url
  }
  function handleEventCancel() {
    if (eventInd) {
      setEventToggleInd(true);
    } else {
      setEventToggleInd(false);
    }
   }

   const { taskInd } = props.permissionsData;
  console.log(taskInd);
  const [taskToggleInd, setTaskToggleInd] = useState(taskInd);
  function handleTaskClick(checked) {
    console.log(taskInd);
    if (taskInd) {
      //disable url
      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        taskInd: taskInd ? false : true,
      }, props.userId);
      setTaskToggleInd(taskInd ? false : true);
    } else {

      props.addingPermissions({
        ...props.permissionsData,
        userId: props.userId,
        taskInd: taskInd ? false : true,
      }, props.userId);
      setTaskToggleInd(taskInd ? false : true);
    }

    //check if from backend we got candidate value true then add condition like if tru then call disable url else enable url
  }
  function handleTaskCancel() {
    if (taskInd) {
      setTaskToggleInd(true);
    } else {
      setTaskToggleInd(false);
    }
   }
  return (
    <div className="rdm-panel">

      {/* <StyledLabel>
           {tNow("Klik om te delen")}
      </StyledLabel> */}
      {/* <PermissionForm /> */}
      <div className="rdm-panel-header">
        <div>
          <h2><FormattedMessage id="app.permission" defaultMessage="Permission" /></h2>
          <p>{tNow("Bepaal per onderdeel of gegevens binnen de organisatie gedeeld worden. Elke wijziging wordt direct opgeslagen na bevestiging.")}</p>
        </div>
      </div>
       <div className="rdm-setting-row">
        <span className="rdm-setting-row-label"><FormattedMessage
                         id="app.talent"
                         defaultMessage="Talent"
                        /></span>
        <div>
          <Popconfirm
            title={tNow("Weet je zeker dat je dit wilt wijzigen?")}
            onConfirm={handleCandidateClick}
            onCancel={handleCancel}
            okText={tNow("Ja, wijzigen")}
            cancelText={tNow("Annuleren")}
          >
            <Switch
              
              checked={candidateInd || candidateShareInd}
              checkedChildren={<FormattedMessage
                         id="app.share"
                         defaultMessage="Share"
                        />}
              unCheckedChildren={<FormattedMessage
                         id="app.withhold"
                         defaultMessage="Withhold"
                        />}
            />
          </Popconfirm>
        </div>
      </div>

      <div className="rdm-setting-row">
        <span className="rdm-setting-row-label"><FormattedMessage
                         id="app.planner"
                         defaultMessage="Planner"
                        /></span>
        <Popconfirm
          title={tNow("Weet je zeker dat je dit wilt wijzigen?")}

          // onConfirm={this.props.contactId ? this.onChange : this.handleError}
          onConfirm={() => {
            handlePlannerClick();
          }}
          onCancel={handlePlannerCancel}
          okText={tNow("Ja, wijzigen")}
          cancelText={tNow("Annuleren")}
        >
          <Switch
            
            checked={plannerInd || plannerShareInd}
            checkedChildren={<FormattedMessage
                         id="app.share"
                         defaultMessage="Share"
                        />}
            unCheckedChildren={<FormattedMessage
                         id="app.withhold"
                         defaultMessage="Withhold"
                        />}
          />
        </Popconfirm>
      </div>
      <div className="rdm-setting-row">
        <span className="rdm-setting-row-label"><FormattedMessage
                         id="app.contact"
                         defaultMessage="Contact"
                        /></span>
        <Popconfirm
          title={tNow("Weet je zeker dat je dit wilt wijzigen?")}
          onConfirm={() => {
            handleContactClick();
          }}
          onCancel={handleContactCancel}
          okText={tNow("Ja, wijzigen")}
          cancelText={tNow("Annuleren")}
        >
          <Switch
           
            checked={contactToggleInd || contactInd}
            checkedChildren={<FormattedMessage
                         id="app.share"
                         defaultMessage="Share"
                        />}
            unCheckedChildren={<FormattedMessage
                         id="app.withhold"
                         defaultMessage="Withhold"
                        />}
          />
        </Popconfirm>
      </div>
      <div className="rdm-setting-row">
        <span className="rdm-setting-row-label"><FormattedMessage
                         id="app.partner"
                         defaultMessage="Partner"
                        /></span>
        <Popconfirm
          title={tNow("Weet je zeker dat je dit wilt wijzigen?")}

          // onConfirm={this.props.contactId ? this.onChange : this.handleError}
          onConfirm={() => {
            handlePartnerClick();
          }}
          onCancel={handlePartnerCancel}
          okText={tNow("Ja, wijzigen")}
          cancelText={tNow("Annuleren")}
        >
          <Switch
            
            checked={partnerInd || partnerToggleInd}
            checkedChildren={<FormattedMessage
                         id="app.share"
                         defaultMessage="Share"
                        />}
            unCheckedChildren={<FormattedMessage
                         id="app.withhold"
                         defaultMessage="Withhold"
                        />}
          />
        </Popconfirm>
      </div>
      <div className="rdm-setting-row">
        <span className="rdm-setting-row-label"><FormattedMessage
                         id="app.partnercontact"
                         defaultMessage="partnercontact"
                        /></span>
        <Popconfirm
          title={tNow("Weet je zeker dat je dit wilt wijzigen?")}

          // onConfirm={this.props.contactId ? this.onChange : this.handleError}
          onConfirm={() => {
            handlePartnerContactClick();
          }}
          onCancel={handlePartnerContactCancel}
          okText={tNow("Ja, wijzigen")}
          cancelText={tNow("Annuleren")}
        >
          <Switch
            
            checked={partnerContactInd || partnerContactToggleInd}
            checkedChildren={<FormattedMessage
                         id="app.share"
                         defaultMessage="Share"
                        />}
            unCheckedChildren={<FormattedMessage
                         id="app.withhold"
                         defaultMessage="Withhold"
                        />}
          />
        </Popconfirm>
      </div>
      <div className="rdm-setting-row">

        <span className="rdm-setting-row-label"><FormattedMessage
                         id="app.customer"
                         defaultMessage="Customer"
                        /></span>
        <Popconfirm
          title={tNow("Weet je zeker dat je dit wilt wijzigen?")}

          onConfirm={() => {
            handleCustomerClick();
          }}
          onCancel={handleCustomerCancel}
          okText={tNow("Ja, wijzigen")}
          cancelText={tNow("Annuleren")}
        >
          <Switch
            
            checked={customerInd || customerToggleInd}
            checkedChildren={<FormattedMessage
                         id="app.share"
                         defaultMessage="Share"
                        />}
            unCheckedChildren={<FormattedMessage
                         id="app.withhold"
                         defaultMessage="Withhold"
                        />}
          />
        </Popconfirm>
      </div>
      <div className="rdm-setting-row">
        <span className="rdm-setting-row-label"><FormattedMessage
                         id="app.opportunity"
                         defaultMessage="Opportunity"
                        /></span>
        <Popconfirm
          title={tNow("Weet je zeker dat je dit wilt wijzigen?")}

          onConfirm={() => {
            handleOpportunityClick();
          }}
          onCancel={handleOpportunityCancel}
          okText={tNow("Ja, wijzigen")}
          cancelText={tNow("Annuleren")}
        >

          <Switch
            
            checked={opportunityInd || opportunityToggleInd}
            checkedChildren={<FormattedMessage
                         id="app.share"
                         defaultMessage="Share"
                        />}
            unCheckedChildren={<FormattedMessage
                         id="app.withhold"
                         defaultMessage="Withhold"
                        />}
          />
        </Popconfirm>
      </div>
      <div className="rdm-setting-row">
        <span className="rdm-setting-row-label"><FormattedMessage
                         id="app.call"
                         defaultMessage="Call"
                        /></span>
        <Popconfirm
          title={tNow("Weet je zeker dat je dit wilt wijzigen?")}

          onConfirm={() => {
            handleCallClick();
          }}
          onCancel={handleCallCancel}
          okText={tNow("Ja, wijzigen")}
          cancelText={tNow("Annuleren")}
        >

          <Switch
            
            checked={callInd || callToggleInd}
            checkedChildren={<FormattedMessage
                         id="app.share"
                         defaultMessage="Share"
                        />}
            unCheckedChildren={<FormattedMessage
                         id="app.withhold"
                         defaultMessage="Withhold"
                        />}
          />
        </Popconfirm>
      </div>
      <div className="rdm-setting-row">
        <span className="rdm-setting-row-label"><FormattedMessage
                         id="app.event"
                         defaultMessage="event"
                        /></span>
        <Popconfirm
          title={tNow("Weet je zeker dat je dit wilt wijzigen?")}

          onConfirm={() => {
            handleEventClick();
          }}
          onCancel={handleEventCancel}
          okText={tNow("Ja, wijzigen")}
          cancelText={tNow("Annuleren")}
        >

          <Switch
            
            checked={eventInd || eventToggleInd}
            checkedChildren={<FormattedMessage
                         id="app.share"
                         defaultMessage="Share"
                        />}
            unCheckedChildren={<FormattedMessage
                         id="app.withhold"
                         defaultMessage="Withhold"
                        />}
          />
        </Popconfirm>
      </div>
      <div className="rdm-setting-row">
        <span className="rdm-setting-row-label"><FormattedMessage
                         id="app.task"
                         defaultMessage="Task"
                        /></span>
        <Popconfirm
          title={tNow("Weet je zeker dat je dit wilt wijzigen?")}

          onConfirm={() => {
            handleTaskClick();
          }}
           onCancel={handleTaskCancel}
          okText={tNow("Ja, wijzigen")}
          cancelText={tNow("Annuleren")}
        >

          <Switch
            
            checked={taskInd || taskToggleInd}
            checkedChildren={<FormattedMessage
                         id="app.share"
                         defaultMessage="Share"
                        />}
            unCheckedChildren={<FormattedMessage
                         id="app.withhold"
                         defaultMessage="Withhold"
                        />}
          />
        </Popconfirm>
      </div>


    </div>
  );
}

const mapStateToProps = ({ permissions, auth }) => ({
  permissionsData: permissions.permissionsData,
  userId: auth.userDetails.userId,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      getPermissions,
      addingPermissions
    },
    dispatch
  );

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(PermissionsDetailsLeft);
