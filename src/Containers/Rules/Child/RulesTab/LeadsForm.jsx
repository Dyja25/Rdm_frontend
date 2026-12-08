import { useState, useEffect } from "react";
import { connect } from "react-redux";
import { FormattedMessage } from "react-intl";
import { bindActionCreators } from "redux";
import { Alert, Button } from "antd";
import { Formik, Form, Field } from "formik";
import { InputComponent } from "../../../../Components/Forms/Formik/InputComponent";
import "../../../../Components/Forms/Formik/SelectComponent";
import { FlexContainer } from "../../../../Components/UI/Layout";
import "../../../../Components/UI/Elements/StyledLabel.jsx";
import Spacer from "../../../../Components/UI/Elements/Spacer.jsx";
import { addLeaves, getLeavesDetails } from "../../../Settings/SettingsAction";
import { leaveRulesSchema } from '../../ruleValidation';


import { tNow } from "../../../../Language/useT";
function LeadsForm(props) {
  const { getLeavesDetails } = props;
  const [visible, setVisible] = useState(false);

  const handleChange = (checked) => {

    setVisible(checked);
  };
  useEffect(() => {
    getLeavesDetails();
    // props.getOnlySalesUser();
  }, [getLeavesDetails]);

  // const teamOption = useMemo(() => {
  //   if (!props.onlySalesUsers) return [];
  //   return (
  //     props.onlySalesUsers.length &&
  //     props.onlySalesUsers.map((user) => {
  //       return {
  //         label: `${user.firstName} - ${user.emailId}` || "",
  //         value: user.userId,
  //       };
  //     })
  //   );
  // }, [props.onlySalesUsers]);

  if (props.loadError) return <Alert type="error" showIcon message={tNow("De verlofregels konden niet worden geladen.")} action={<Button onClick={getLeavesDetails}>{tNow("Opnieuw proberen")}</Button>} />;
  return (
    <>
      <Formik
        enableReinitialize
        initialValues={{
          // employeeId: props.userId,

          maximumLeaves: props.leaveData.maximumLeaves ?? "",
          carryForward: props.leaveData.carryForward ?? "",

          maximumCarryForward: props.leaveData.maximumCarryForward ?? "",
          // organizationId: props.organizationId,
        }}
        validationSchema={leaveRulesSchema}
        onSubmit={(values) => {
          if (props.addingLeaves) return;
          props.addLeaves(values);
        }}
      >
        {({ values }) => (
          <Form className="form-background">
            {props.saveError && <Alert type="error" showIcon message={tNow("Opslaan is mislukt. Je invoer is behouden.")} />}
            <fieldset disabled={props.loading || props.addingLeaves} style={{ border: 0, padding: 0, minWidth: 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div className="rdm-rules-form">
                <Field
                  isRequired
                  name="maximumLeaves"
                  // label={tNow("Maximaal verlof (dagen)")}
                  label={<FormattedMessage
                    id="app.maxleavesindays"
                    defaultMessage="Max leaves (in days)"
                  />}
                  width={"100%"}
                  isColumn
                  component={InputComponent}
                  inlineLabel
                // style={{
                //   flexBasis: "80%",
                //   marginTop: "0.25em",
                //   height: "2.0625em",
                // }}
                />
                <Spacer />
                <Field
                  isRequired
                  name="carryForward"
                  //label={tNow("Meenemen (%)")}
                  label={<FormattedMessage
                    id="app.carryforward%"
                    defaultMessage="Carry Forward(%)"
                  />}
                  inlineLabel
                  width={"100%"}
                  isColumn
                  component={InputComponent}
                // style={{
                //   flexBasis: "80%",
                //   marginTop: "0.25em",
                //   height: "2.0625em",
                // }}
                />
                <Spacer />
                <Field
                  isRequired
                  name="maximumCarryForward"
                  //label={tNow("Maximaal meenemen (%)")}
                  label={<FormattedMessage
                    id="app.maxcarryforward%"
                    defaultMessage="Max Carry Forward(%)"
                  />}
                  inlineLabel
                  width={"100%"}
                  isColumn
                  component={InputComponent}
                // style={{
                //   flexBasis: "80%",
                //   marginTop: "0.25em",
                //   height: "2.0625em",
                // }}
                />
                <Spacer />

                {/* <FlexContainer justifyContent="space-between">
                  <div style={{ width: "50%", marginTop: "0.625em" }}>
                    <StyledLabel>{tNow("Toewijzen aan")}</StyledLabel>
                    <Switch
                      style={{ width: "7.5em", marginLeft: "0.625em" }}
                      onChange={handleChange}
                      checked={true}
                      checkedChildren="Specific"
                      unCheckedChildren="Round Robin"
                    />
                  </div>
                </FlexContainer> */}

                <Spacer />
                {/* <Field
                  name="userId"
                  label={tNow("Salesgebruiker")}
                  isRequired
                  isColumn
                  style={{
                    flexBasis: "80%",

                    marginTop: "0.25em",
                  }}
                  component={SelectComponent}
                  options={Array.isArray(teamOption) ? teamOption : []}
                /> */}
                <Spacer />
                <FlexContainer justifyContent="flex-end">
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={props.addingLeaves}
                  >
                    {/* Submit */}
                    <FormattedMessage
                    id="app.submit"
                    defaultMessage="Submit"
                  />
                  </Button>
                </FlexContainer>

                <Spacer />
              </div>
            </div>
            </fieldset>
          </Form>
        )}
      </Formik>
    </>
  );
}

const mapStateToProps = ({ auth, settings, team }) => ({
  userId: auth.userDetails.userId,
  addingLeaves: settings.addingLeaves,
  leaveData: settings.leaveData,
  loading: settings.fetchingLeaveDetails,
  loadError: settings.fetchingLeaveDetailsError,
  saveError: settings.addingLeavesError,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      addLeaves,
      getLeavesDetails,
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(LeadsForm);
