import { useState, useEffect } from "react";
import { connect } from "react-redux";
import { FormattedMessage } from "react-intl";
import { bindActionCreators } from "redux";
import { Alert, Button } from "antd";
import { Formik, Form, Field } from "formik";
import { InputComponent } from "../../../../Components/Forms/Formik/InputComponent";
import { mileageRulesSchema } from '../../ruleValidation';
import "../../../../Components/Forms/Formik/SelectComponent";
import { FlexContainer } from "../../../../Components/UI/Layout";
import "../../../../Components/UI/Elements/StyledLabel.jsx";
import Spacer from "../../../../Components/UI/Elements/Spacer.jsx";
import { tNow } from "../../../../Language/useT";
import {
  updateMileage,
  getMileageDetails } from "../../../Settings/SettingsAction";


function MileageForm(props) {
  const { getMileageDetails, userId } = props;
  const [visible, setVisible] = useState(false);

  const handleChange = (checked) => {

    setVisible(checked);
  };
  useEffect(() => {
    getMileageDetails(userId);
    // props.getOnlySalesUser();
  }, [getMileageDetails, userId]);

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

  if (props.loadError) return <Alert type="error" showIcon message={tNow("Het kilometertarief kon niet worden geladen.")} action={<Button onClick={() => getMileageDetails(userId)}>Opnieuw proberen</Button>} />;
  return (
    <>
      <Formik
        enableReinitialize
        initialValues={{
          // employeeId: props.userId,
        mileageRate:props.mileageData.mileageRate ?? "" ,
          organizationId: props.organizationId,
          userId:props.userId
        }}
        validationSchema={mileageRulesSchema}
        onSubmit={(values) => {
          if (props.updatingMileage) return;
          props.updateMileage(values);
        }}
      >
        {({ values }) => (
          <Form className="form-background">
            {props.saveError && <Alert type="error" showIcon message={tNow("Opslaan is mislukt. Je invoer is behouden.")} />}
            <fieldset disabled={props.loading || props.updatingMileage} style={{ border: 0, padding: 0, minWidth: 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div className="rdm-rules-form">
                <Field
                  isRequired
                  name="mileageRate"
                  // label={tNow("Maximaal verlof (dagen)")}
                  label={<FormattedMessage
                    id="app.mileagerate"
                    defaultMessage="Mileage rate in EUR/km"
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
                <FlexContainer justifyContent="flex-end">
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={props.updatingMileage}
                  >
                    {tNow("Bijwerken")}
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
  organizationId: auth.userDetails.organizationId,
  addingLeaves: settings.addingLeaves,
  updatingMileage: settings.updatingMileage,
  mileageData: settings.mileageData,
  loading: settings.fetchingMileageDetails,
  loadError: settings.fetchingMileageDetailsError,
  saveError: settings.updatingMileageError,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      updateMileage,
      getMileageDetails,
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(MileageForm);
