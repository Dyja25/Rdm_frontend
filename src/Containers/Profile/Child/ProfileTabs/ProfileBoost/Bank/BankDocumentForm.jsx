import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { Button } from "antd";
import { Formik, Form, FastField } from "formik";
import Spacer from "../../../../../../Components/UI/Elements/Spacer.jsx";
import "../../../../../../Components/UI/Elements/StyledLabel.jsx";
import { InputComponent } from "../../../../../../Components/Forms/Formik/InputComponent";
import "../../../../../../Components/Forms/Formik/TextareaComponent";
import * as Yup from "yup";
import { FlexContainer } from "../../../../../../Components/UI/Layout";
import "../../../../../../Components/Forms/Formik/DragableUpload";
import Upload from "../../../../../../Components/Forms/Formik/Upload";
import "../../../../../../Components/Forms/Formik/SelectComponent";
import "../../../../../../Components/Forms/Formik/SearchSelect";
import { addBankDetails } from "../../../../ProfileAction";
import { FormattedMessage } from "react-intl";

import { tNow } from "../../../../../../Language/useT";
const documentSchema = Yup.object().shape({
  documentId: Yup.string().required("Input needed !"),
});
class BankDocumentForm extends Component {
  render() {
    const { addingBankDetails } = this.props;
    return (
      <>
        <Formik
          // enableReinitialize
          initialValues={{
            employeeId: this.props.employeeId,
            accountName:"",
            bankName: "",
            branchName: "",
            ifscCode: "",
            accountNo: "",
          }}
          // validationSchema={documentSchema}
          onSubmit={(values, { resetForm }) => {
            console.log(values);

            this.props.addBankDetails(values, this.props.employeeId);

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
              <div
                style={{
                  width: "100%",
                   }}
              >
                  <FastField name="imageId" component={Upload} />
                <div style={{ width: "100%" }}>
                  <FastField
                    name="accountName"
                    //label={tNow("Rekeningnummer")}
                    label={
                      <FormattedMessage
                        id="app.accountHolder"
                        defaultMessage="Account Holder"
                      />
                    }
                    isColumn
                    margintop={"0.25em"}
                    component={InputComponent}
                    inlineLabel
                    //style={{ flexBasis: "80%", width: "100%" }}
                  />
                </div>
                <Spacer/>
                <div style={{ width: "100%" }}>
                  <FastField
                    name="accountNo"
                    //label={tNow("Rekeningnummer")}
                    label={
                      <FormattedMessage
                        id="app.accountNo"
                        defaultMessage="Account Number"
                      />
                    }
                    isColumn
                    margintop={"0.25em"}
                    selectType="number"
                    component={InputComponent}
                    inlineLabel
                   // style={{ flexBasis: "80%", width: "100%" }}
                  />
                </div>
                <Spacer />
                <FlexContainer>
                  <div style={{ width: "47%" }}>
                    <FastField
                      name="ifscCode"
                      //label={tNow("SWIFT-/IFSC-code")}
                      label={
                        <FormattedMessage
                          id="app.ifsccode"
                          defaultMessage="SWIFT/IFSC Code"
                        />
                      }
                      className="field"
                      isColumn
                      width={"100%"}
                      component={InputComponent}
                      inlineLabel
                      />
                  </div>
                  &nbsp;&nbsp;
                  <div style={{ width: "50%" }}>
                    <FastField
                      name="branchName"
                      // label={tNow("Vestiging")}
                      label={
                        <FormattedMessage
                          id="app.branchname"
                          defaultMessage="Branch Name"
                        />
                      }
                      type="text"
                      width={"100%"}
                      isColumn
                      component={InputComponent}
                      inlineLabel
                      />
                  </div>
                </FlexContainer>
                <Spacer />
                <div style={{ width: "100%" }}>
                  <FastField
                    isRequired
                    name="bankName"
                    //label={tNow("Banknaam")}
                    label={
                      <FormattedMessage
                        id="app.bankname"
                        defaultMessage="Bank Name"
                      />
                    }
                    type="text"
                    width={"100%"}
                    isColumn
                    component={InputComponent}
                    inlineLabel
                    />
                </div>
              </div>

              <Spacer />
              <FlexContainer justifyContent="flex-end">
                <Button
                  htmlType="submit"
                  type="primary"
                  Loading={addingBankDetails}
                >
                  {/* Submit */}
                  <FormattedMessage
                        id="app.submit"
                        defaultMessage="Submit"
                      />
                </Button>
              </FlexContainer>
            </Form>
          )}
        </Formik>
      </>
    );
  }
}

const mapStateToProps = ({ employee, profile }) => ({
  addingBankDetails: profile.addingBankDetails,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators({ addBankDetails }, dispatch);
export default connect(mapStateToProps, mapDispatchToProps)(BankDocumentForm);
