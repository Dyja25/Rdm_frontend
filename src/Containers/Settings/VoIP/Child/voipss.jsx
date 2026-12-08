import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { Button, Divider } from "antd";
import { MainWrapper, FlexContainer } from "../../../Components/UI/Layout";
import TextInput from "../../../Components/UI/Elements/TextInput.jsx";
import SubTitle from "../../../Components/UI/Elements/SubTitle.jsx";
import Spacer from "../../../Components/UI/Elements/Spacer.jsx";
import { addTwilioCredentials, getTwilioCredentials } from "./VoIPAction";
import { tNow } from "../../../../Language/useT";
class Voip extends Component {
  constructor(props) {
    super(props);
    this.state = {
      sid: "",
      authorizationToken: "",
      phoneNo: ""
    };
  }
  onChange = ({ target: { name, value } }) => this.setState({ [name]: value });
  handleSubmit = () => this.props.addTwilioCredentials(this.state);
  componentDidMount() {
    this.props.getTwilioCredentials(this.props.organizationId);
  }
  render() {
    const { sid, authorizationToken, phoneNo } = this.state;
    const {
      addingTwilioCredential,
      fetchingTwilioCredential,
      updatingTwilioCredential,
      twilioCredential
    } = this.props;
    console.log(twilioCredential);
    return (
      <FlexContainer justifyContent="center">
        <MainWrapper style={{ width: "auto", padding: "1rem" }}>
          <h2>{tNow("Telefonie (VoIP)")}</h2>
          <Button type="primary">{tNow("Twilio-account toevoegen")}</Button>
          <br />
          <Spacer />
          <FlexContainer flexDirection="column">
            <TextInput
              name="sid"
              placeholder={tNow("Account-SID")}
              label={tNow("Account-SID")}
              onChange={this.onChange}
              value={sid}
            />
            <Spacer />
            <TextInput
              name="authorizationToken"
              placeholder={tNow("Auth-token")}
              label={tNow("Auth-token")}
              onChange={this.onChange}
              value={authorizationToken}
            />
            <Spacer />
            <TextInput
              name="phoneNo"
              placeholder={tNow("Twilio-nummer")}
              label={tNow("Twilio-nummer")}
              onChange={this.onChange}
              value={phoneNo}
            />
            <Spacer />
            <Button
              type="primary"
              onClick={this.handleSubmit}
              Loading={addingTwilioCredential}
            >
              {tNow("Opslaan")}
            </Button>
          </FlexContainer>
          <Divider />
          {fetchingTwilioCredential ? (
            <p>{tNow("Laden…")} </p>
          ) : (
              <>
                {twilioCredential &&
                  twilioCredential.map((cred, i) => {
                    return (
                      <div key={i}>
                        <SubTitle>{`SID:  ${cred.sid}`}</SubTitle>
                        <SubTitle>{`Token:  ${cred.authorizationToken}`}</SubTitle>
                        <SubTitle>{`Phone:  ${cred.phoneNo}`}</SubTitle>
                      </div>
                    );
                  })}
              </>
            )}
        </MainWrapper>
      </FlexContainer>
    );
  }
}
const mapStateToProps = ({ auth, voip }) => ({
  organizationId: auth.userDetails.organizationId,
  twilioCredential: voip.twilioCredential,
  addingTwilioCredential: voip.addingTwilioCredential,
  fetchingTwilioCredential: voip.fetchingTwilioCredential,
  updatingTwilioCredential: voip.updatingTwilioCredential
});
const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      addTwilioCredentials,
      getTwilioCredentials
    },
    dispatch
  );
export default connect(mapStateToProps, mapDispatchToProps)(Voip);
