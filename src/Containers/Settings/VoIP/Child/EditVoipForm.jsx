import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { FormattedMessage } from "react-intl";
import { Button } from "antd";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import Spacer from "../../../../Components/UI/Elements/Spacer.jsx";
import { InputComponent } from "../../../../Components/Forms/Formik/InputComponent";
import { updateTwilioCredentials } from "../VoIPAction";
import { FlexContainer } from "../../../../Components/UI/Layout";

import { tNow } from "../../../../Language/useT";
/**
 * yup validation scheme for creating a VoIP
 */
const VoIPSchema = Yup.object().shape({
  sid: Yup.string().required("Account SID is needed!"),
});
class EditVoipForm extends Component {
  handleCallback = () => {
    this.props.handleVoipModalVisible();
  };
  render() {
    const {
      updatingTwilioCredential,
      updateTwilioCredentials,
      setEditingVoip,
    } = this.props;
    return (
      <>
        <Formik
          enableReinitialize
          initialValues={{
            twilioId: setEditingVoip.twilioId,
            sid: setEditingVoip.sid,
            authorizationToken: setEditingVoip.authorizationToken,
            phoneNo: setEditingVoip.phoneNo,
            voipProvider: "",
          }}
          validationSchema={VoIPSchema}
          onSubmit={(values, { resetForm }) => {
            // addTwilioCredential (values)
            console.log(values);
            updateTwilioCredentials(
              values.twilioId,
              values,
              this.handleCallback
            );
            resetForm();
          }}
        >
          {({
            errors,
            touched,
            isSubmitting,
            setFieldValue,
            setFieldTouched,
            values,
            ...rest
          }) => (
            <Form className="form-background">
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div
                  style={{
                    height: "100%",
                    width: "100%",
                  }}
                >
                  <Field
                    name="sid"
                    placeholder={tNow("Account-SID")}
                    //label={tNow("Account-SID")}
                    label={
                      <FormattedMessage
                        id="app.accountsid"
                        defaultMessage="Account SID"
                      />
                    }
                    inlineLabel
                    labelWidth="24%"
                    isRequired
                    width={"100%"}
                    component={InputComponent}
                    style={{ flexBasis: "80%" }}
                  />
                  <Spacer />
                  <Field
                    isRequired
                    name="authorizationToken"
                    placeholder={tNow("Auth-token")}
                    //label={tNow("Auth-token")}
                    label={
                      <FormattedMessage
                        id="app.authorizationToken"
                        defaultMessage="Auth token"
                      />
                    }
                    inlineLabel
                    labelWidth="24%"
                    width={"100%"}
                    component={InputComponent}
                    style={{ flexBasis: "80%" }}
                  />
                  <Spacer />
                  <Field
                    isRequired
                    name="phoneNo"
                    placeholder={tNow("Twilio-nummer")}
                    //label={tNow("Twilio-nummer")}
                    label={
                      <FormattedMessage
                        id="app.phoneNo"
                        defaultMessage="Twilio number"
                      />
                    }
                    labelWidth="24%"
                    component={InputComponent}
                    inlineLabel
                    width={"100%"}
                    style={{ flexBasis: "80%" }}
                  />
                  <Spacer />
                  <Field
                    isRequired
                    name="voipProvider"
                    placeholder={tNow("VoIP-provider")}
                    //label={tNow("VoIP-provider")}
                    label={
                      <FormattedMessage
                        id="app.voipProvider"
                        defaultMessage="VoIP Provider"
                      />
                    }
                    labelWidth="24%"
                    component={InputComponent}
                    inlineLabel
                    width={"100%"}
                    style={{ flexBasis: "80%" }}
                  />
                  <Spacer />
                </div>
              </div>
              <FlexContainer justifyContent="flex-end">
                <Button
                  type="primary"
                  htmlType="submit"
                  Loading={updatingTwilioCredential}
                >
                  <FormattedMessage id="app.update" defaultMessage="Update" />
                  {/* Update */}
                </Button>
              </FlexContainer>
            </Form>
          )}
        </Formik>
      </>
    );
  }
}
const mapStateToProps = ({ auth, voip }) => ({
  updatingTwilioCredential: voip.updatingTwilioCredential,
  setEditingVoip: voip.setEditingVoip,
  twilioId: voip.setEditingVoip.twilioId,
  updateTwilioCredentials: voip.updateTwilioCredentials,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      updateTwilioCredentials,
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(EditVoipForm);
