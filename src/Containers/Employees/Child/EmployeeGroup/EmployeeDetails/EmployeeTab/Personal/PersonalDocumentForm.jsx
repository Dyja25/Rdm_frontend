import { Component } from "react";
import { connect } from "react-redux";
import { FormattedMessage } from "react-intl";
import { bindActionCreators } from "redux";
import { Button } from "antd";
import { Formik, Form, Field, FieldArray, FastField } from "formik";
import Spacer from "../../../../../../../Components/UI/Elements/Spacer.jsx";
import "../../../../../../../Components/UI/Elements/StyledLabel.jsx";
import { InputComponent } from "../../../../../../../Components/Forms/Formik/InputComponent";
// import { TextareaComponent } from "../../../../../../Components/Forms/Formik/TextareaComponent";
import * as Yup from "yup";
import { FlexContainer } from "../../../../../../../Components/UI/Layout";
import { SelectComponent } from "../../../../../../../Components/Forms/Formik/SelectComponent";
import SearchSelect from "../../../../../../../Components/Forms/Formik/SearchSelect";
// import Upload from "../../../../../../Components/Forms/Formik/Upload";
import AddressFieldArray from "../../../../../../../Components/Forms/Formik/AddressFieldArray.jsx";
import "antd";
import { addPersonalDetails } from "../../../../../../Profile/ProfileAction";

import { tNow } from "../../../../../../../Language/useT";
function onChange(date, dateString) {}

const phoneRegExp = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;
const documentSchema = Yup.object().shape({
  emailId: Yup.string().email("Enter a valid Email"),
  firstName: Yup.string().required("Please provide First Name"),
  phoneNo: Yup.string().matches(phoneRegExp, "Enter a valid Phone No"),
  mobileNo: Yup.string().matches(phoneRegExp, "Enter a valid Mobile No"),

  documentId: Yup.string().required("Input needed !"),
});

class PersonalDocumentForm extends Component {
  render() {
    const {
      addingContact,
      users,
      accountId,
      defaultAccounts,
      defaultOpportunities,
      callback,
      addingPersonalDetails,
    } = this.props;
    console.log(accountId);

    return (
      <>
        <Formik
          // enableReinitialize
          initialValues={{
            employeeId: this.props.employeeId,
            bloodGroup: "",
            dob: "",
            contactSalutation: "",
            contactFirstName: "",
            contactMiddleName: "",
            contactLastName: "",
            mobileNo: "",
            phoneNo: "",

            address: [
              {
                address1: "",
                town: "",
                houseNo:"",
                postalCode: "",
                country: "",
              },
            ],
          }}
          // validationSchema={documentSchema}
          onSubmit={(values, { resetForm }) => {
            console.log(values);
            this.props.addPersonalDetails(
              { ...values },

              this.props.employeeId,

              resetForm()
            );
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
                          <div style={{ display: "flex", justifyContent: "space-between",height: "70vh",paddingRight: "0.6em"  }}>
                            <div
                              style={{
                                height: "100%",
                                width: "45%",
                              }}
                            >
                <FlexContainer flexWrap="nowrap" alignItems="flex-start">
                                    <div style={{ padding:"2px",width: "100%" }}>
                                                         <FlexContainer
                                      style={{
                                        width: "100%",
                                        display: "flex",
                                        flexDirection: "row",
                                        alignItems: "flex-start",
                                      }}
                                    >
               <div style={{ width: "40%" }}>
                      <FastField
                        name="contactSalutation"
                        type="text"
                        //label={tNow("Aanhef")}
                        label={
                          <FormattedMessage
                            id="app.salutation"
                            defaultMessage="Salutation"
                          />
                        }
                        options={["Mr.", "Ms.", "None"]}
                        component={SelectComponent}
                        inlineLabel
                        isColumn
                         style={{
          width: "95%",
          height: "38px",
          border: "1px solid #d9d9d9",
          outline: "none",
          boxShadow: "none",
        }}
                        className="w-full"
                         />
                    </div>
                     <div style={{ width: "60%" }}>
                      <FastField
                        isRequired
                        name="contactFirstName"
                        //label={tNow("Voornaam")}
                        label={
                          <FormattedMessage
                            id="app.firstname"
                            defaultMessage="First Name"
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
                 <FlexContainer
                                        style={{
                                          width: "100%",
                                          display: "flex",
                                          flexDirection: "row",
                                          alignItems: "flex-start",
                                        }}
                                      >
                   <div style={{ width: "40%" }}>
                    <FastField
                        name="contactMiddleName"
                        //label={tNow("Tussenvoegsel")}
                        label={
                          <FormattedMessage
                            id="app.middleName"
                            defaultMessage="Middle"
                          />
                        }
                        type="text"
                        style={{
           width: "95%",
          // height: "38px",
          // border: "1px solid #d9d9d9",
          // outline: "none",
          // boxShadow: "none",
        }}
        className="wull"
                        isColumn
                        component={InputComponent}
                        inlineLabel
                       />

                    </div>
                    <div style={{ width: "60%" }}>
                      <FastField
                        name="contactLastName"
                        //label={tNow("Achternaam")}
                        label={
                          <FormattedMessage
                            id="app.lastname"
                            defaultMessage="Last Name"
                          />
                        }
                        type="text"
                        className="w-full"
                            style={{width:"100%"}}
                        isColumn
                        component={InputComponent}
                        inlineLabel
                         />
                    </div>
                  </FlexContainer>
                  </div>
                  </FlexContainer>
                  <Spacer />
                  <FlexContainer justifyContent="space-between">
                    <div style={{ width: "47%" }}>
                      <Field
                        name="countryDialCode"
                        //label={tNow("Mobiel")}
                        label={
                          <FormattedMessage
                            id="app.mobile#"
                            defaultMessage="Mobile #"
                          />
                        }
                        isColumn
                        isColumnWithoutNoCreate
                        selectType="dialCode"
                        component={SearchSelect}
                        inlineLabel
                        />
                    </div>
                    <div style={{ width: "47%" }}>
                      <Field
                        type="text"
                        name="mobileNo"
                        label={
                          <FormattedMessage
                            id="app.mobilenumber"
                            defaultMessage="Mobile No"
                          />
                        }
                        placeholder={tNow("Mobiel")}
                        component={InputComponent}
                        inlineLabel
                        width={"100%"}
                        isColumn
                        />
                    </div>
                  </FlexContainer>
                  <Spacer />

                  <FlexContainer justifyContent="space-between">
                    <div style={{ width: "47%" }}>
                      <Field
                        name="countryDialCode1"
                        // label={tNow("Telefoon")}
                        label={
                          <FormattedMessage
                            id="app.phone#"
                            defaultMessage="Phone #"
                          />
                        }
                        isColumn
                        isColumnWithoutNoCreate
                        selectType="dialCode"
                        component={SearchSelect}
                        inlineLabel
                        />
                    </div>
                    <div style={{ width: "47%" }}>
                      <Field
                        type="text"
                        name="phoneNo"
                        label={
                          <FormattedMessage
                            id="app.phoneNumber"
                            defaultMessage="Phone No"
                          />
                        }
                        placeholder={tNow("Telefoon")}
                        component={InputComponent}
                        inlineLabel
                        width={"100%"}
                        isColumn
                         />
                    </div>
                  </FlexContainer>
                  {/* <FlexContainer justifyContent="space-between"> */}

                  {/* </FlexContainer> */}
                  <Spacer />

                  <Spacer />
                </div>

                <div
                  style={{
                    width: "45%",
                     }}
                >
                  <FieldArray
                    name="Address"
                    render={(arrayHelpers) => (
                      <AddressFieldArray
                        singleAddress
                        arrayHelpers={arrayHelpers}
                        values={values}
                      />
                    )}
                  />

                  <Spacer style={{ marginBottom: "0.9375em" }} />
                </div>
                <Spacer />
              </div>
              <Spacer />
              <FlexContainer justifyContent="flex-end">
                <Button
                  htmlType="submit"
                  type="primary"
                  Loading={addingPersonalDetails}
                >
                  <FormattedMessage id="app.submit" defaultMessage="Submit" />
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
  // userId: auth.userDetails.userId,
  employeeId: employee.singleEmployee.employeeId,
  addingPersonalDetails: profile.addingPersonalDetails,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators({ addPersonalDetails }, dispatch);
export default connect(
  mapStateToProps,
  mapDispatchToProps
)(PersonalDocumentForm);
