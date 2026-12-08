import React, { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import VoIPHeader from "./Child/VoIPHeader";
import AddIntegrationModal from "./Child/AddIntegrationModal";
import { handleIntegrationModal, getTwilioCredentials } from "./VoIPAction";
import { getEmailCredentials } from "../Email/EmailAction";
import { FlexContainer } from "../../../Components/UI/Layout";
import BussinessCard from "../../../Components/UI/Elements/BussinessCard.jsx";

class VoIP extends Component {
  componentDidMount() {
    const {
      getTwilioCredentials,
      getEmailCredentials,
      organizationId
    } = this.props;
    getTwilioCredentials(organizationId);
    getEmailCredentials();
  }
  render() {
    const {
      addIntegrationModal,
      handleIntegrationModal,
      twilioCredential,
      fetchingTwilioCredential,
      emailCredential,
      fetchingEmailCredential
    } = this.props;
    return (
      <React.Fragment>
        <VoIPHeader handleIntegrationModal={handleIntegrationModal} />
        <AddIntegrationModal
          addIntegrationModal={addIntegrationModal}
          handleIntegrationModal={handleIntegrationModal}
        />
        <FlexContainer>
          {twilioCredential.length
            ? twilioCredential.map(cred => (
                <BussinessCard key={cred.phoneNo}
                  primaryTitle={"Twilio"}
                  secondaryTitle={cred.phoneNo}
                />
              ))
            : null}

          {emailCredential && Object.prototype.hasOwnProperty.call(emailCredential, "email") && (
            <BussinessCard
              primaryTitle={emailCredential.email}
              secondaryTitle={emailCredential.host}
            />
          )}
        </FlexContainer>
      </React.Fragment>
    );
  }
}
const mapStateToProps = ({ auth, voip, email }) => ({
  organizationId: auth.userDetails.organizationId,
  addIntegrationModal: voip.addIntegrationModal,
  twilioCredential: voip.twilioCredential,
  emailCredential: email.emailCredential
});
const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      handleIntegrationModal,
      getEmailCredentials,
      getTwilioCredentials
    },
    dispatch
  );
export default connect(mapStateToProps, mapDispatchToProps)(VoIP);
