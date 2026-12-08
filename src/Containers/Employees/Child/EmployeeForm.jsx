import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { Alert, Button, Tooltip } from "antd";
import { FormattedMessage } from "react-intl";
import { Formik, Form, Field, FastField } from "formik";
import Spacer from "../../../Components/UI/Elements/Spacer.jsx";
import StyledLabel from "../../../Components/UI/Elements/StyledLabel.jsx";
import { InputComponent } from "../../../Components/Forms/Formik/InputComponent";
import { SelectComponent } from "../../../Components/Forms/Formik/SelectComponent";
import SearchSelect from "../../../Components/Forms/Formik/SearchSelect";
import ButtonGroup from "antd/lib/button/button-group";
import Upload from "../../../Components/Forms/Formik/Upload";
import { Radio } from "antd";
import { addEmployee } from "../EmployeeAction";
import "../../../Components/Forms/Autocomplete/Clearbit";
import "../../../Components/Utils/ProgressiveImage";
import "../../../Config/Auth";
import { FlexContainer } from "../../../Components/UI/Layout";
import { DatePicker } from "../../../Components/Forms/Formik/DatePicker";
import { employeeSchema } from "../employeeValidation";
import { getCountries, getCurrency } from "../../Auth/AuthAction";
import dayjs from "dayjs";
import "../../../Components/Forms/Formik/LazySelect";
import {getDesignations} from "../../Settings/Designation/DesignationAction";
import {getDepartments} from "../../Settings/Department/DepartmentAction";

import { tNow } from "../../../Language/useT";
const phoneRegExp = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;


class EmployeeForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      active: "Full Time",
      workType: "employee",
    };
  }
  glassButtoClick = (type) => {
    this.setState({ active: type });
    // alert(this.state.active)
  };
  radioClick = (c) => {
    this.setState({ workType: c });
  };
  render() {
    const { addEmployee, addingEmployee, addingEmployeeError } = this.props;
    const loadingReferenceData = this.props.fetchingCountries || this.props.fetchingCurrency;
    const missingReferenceData = !this.props.countries?.length || !this.props.currencies?.length;
    const { clearbit } = this.props;
    return (
      <>
        <Formik
          // enableReinitialize
          initialValues={{
            salutation: "",
            firstName: "",
            lastName: "",
            emailId: "",
            countryDialCode: "",
            countryDialCode1: "",
            phoneNo: "",
            dateOfJoining: null,
            currency: "",
            mobileNo: "",
            country: "",
            // currencyName: "",
            //designation: "",
            //department: "",
            designationTypeId:"",
            departmentId:"",
            level: "",
            workplace: "",
            employee_type: this.state.workType,
            job_type: this.state.active,
            reportingManager: this.props.userDetails.userId
              ? this.props.userDetails.userId
              : "",
            address: [
              {
                addressType: "",
                address1: "",
                address2: "",
                town: "",
                street: "",
                city: "",
                postalCode: "",
                country: "",
                latitude: "",
                longitude: "",
              },
            ],
          }}
          validationSchema={employeeSchema}
          onSubmit={(values, { setSubmitting }) => {
            if (addingEmployee) { setSubmitting(false); return; }
            return addEmployee({
              ...values,
              firstName: values.firstName.trim(),
              emailId: values.emailId.trim(),
              dateOfJoining: values.dateOfJoining ? dayjs(values.dateOfJoining).format("YYYY-MM-DD") : null,
              job_type: this.state.active,
              employee_type: this.state.workType,
            });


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
            <Form className="form-background rdm-new-employee-form rdm-polished-form">
              {!loadingReferenceData && missingReferenceData && <Alert
                type="warning"
                showIcon
                message="Landen of valuta ontbreken"
                description="De server levert geen landen of valuta aan. Deze gegevens zijn verplicht om een medewerker op te slaan. Vraag de beheerder om de stamgegevens te controleren. Je invoer blijft behouden."
                action={<Button onClick={() => { this.props.getCountries(); this.props.getCurrency(); }}>Opnieuw laden</Button>}
                style={{ marginBottom: 16 }}
              />}
             <div className="rdm-new-employee-grid"><section className="rdm-new-employee-section"><h3>{tNow("Persoonsgegevens")}</h3>
                   <FlexContainer className="rdm-employee-name-layout" flexWrap="nowrap" alignItems="flex-start">
                  <FastField name="imageId" component={Upload} />
 <div className="rdm-employee-name-fields" style={{ marginLeft: "14px", width: "100%" }}>
                  <FlexContainer
                                        style={{
                                          width: "100%",
                                          display: "flex",
                                          flexDirection: "row",
                                          alignItems: "flex-start",
                                        }}
                                      >
                     <div style={{ width: "50%" }}>
                      <FastField
                        name="salutation"
                        placeholder={tNow("Selecteer")}
                        component={SelectComponent}
                        options={["Mr", "Mrs", "Miss"]}
                        // label={tNow("Aanhef")}
                        label={<FormattedMessage
                          id="app.salutation"
                          defaultMessage="Salutation"
                        />}
                        isColumn
                         className="w-full"
                          style={{
          width: "95%",
          height: "38px",
          border: "1px solid #d9d9d9",
          outline: "none",
          boxShadow: "none",
        }}
                        />
                    </div>
                   <div style={{ width: "50%" }}>
                      <FastField
                        isRequired
                        name="firstName"
                        type="text"
                        isColumn
                        className="w-full"
                            style={{width:"100%"}}
                        label={<FormattedMessage
                          id="app.firstname"
                          defaultMessage="First Name"
                        />}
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
                   <div style={{ width: "50%" }}>
                     <FastField
                        name="middleName"
                        type="text"
                        isColumn
                         className="w-full "
                           style={{
           width: "95%",
          // height: "38px",
          // border: "1px solid #d9d9d9",
          // outline: "none",
          // boxShadow: "none",
        }}
                        //label={tNow("Tussenvoegsel")}
                        label={<FormattedMessage
                          id="app.middleName"
                          defaultMessage="Middle Name"
                        />}
                        component={InputComponent}
                        inlineLabel
                        />

                    </div>
                   <div style={{ width: "50%" }}>
                      <FastField
                        name="lastName"
                        type="text"
                        isColumn
                         className="w-full"
                            style={{width:"100%"}}
                        //label={tNow("Achternaam")}
                        label={<FormattedMessage
                          id="app.lastname"
                          defaultMessage="Last Name"
                        />}

                        component={InputComponent}
                        inlineLabel
                        />
                    </div>
                  </FlexContainer>
                  </div>
                  </FlexContainer>
                  <Spacer />
                  <div>
                    <Field
                      isRequired
                      name="emailId"
                      type="text"
                      isColumn
                      width={"100%"}
                      // label={tNow("E-mail")}
                      label={<FormattedMessage
                        id="app.emailid"
                        defaultMessage="Email"
                      />}
                      component={InputComponent}
                      inlineLabel
                      />
                  </div>

                  <Spacer />
                  <FlexContainer justifyContent="space-between">
                    <div style={{ width: "58%" }}>
                      <Field
                        isRequired
                        name="country"
                        isColumnWithoutNoCreate
                        //label={tNow("Land")}
                        label={<FormattedMessage
                          id="app.country"
                          defaultMessage="Country"
                        />}
                        isColumn
                        // defaultValue={{
                        //   value: this.props.user.currency,
                        // }}
                        selectType="country"
                        placeholder={tNow("Land")}
                        component={SearchSelect}
                        inlineLabel
                      />
                    </div>
                    <div style={{ width: "37%" }}>
                      <Field
                        name="currency"
                        isColumnWithoutNoCreate
                        placeholder={tNow("Valuta")}

                        label={<FormattedMessage
                          id="app.currency"
                          defaultMessage="Currency"
                        />}

                        isColumn
                        selectType="currencyName"
                        isRequired
                        component={SearchSelect}
                        // options={Array.isArray(currency) ? currency : []}

                      />
                    </div>
                  </FlexContainer>

                  <Spacer />
                  <FlexContainer justifyContent="space-between">
                    <div style={{ width: "27%" }}>
                      <Field
                        name="countryDialCode"
                        isColumnWithoutNoCreate
                        //label={tNow("Mobiel")}
                        label={<FormattedMessage
                          id="app.mobile#"
                          defaultMessage="Mobile #"
                        />}
                        isColumn

                        selectType="dialCode"
                        component={SearchSelect}
                        inlineLabel
                        />
                    </div>
                    <div style={{ width: "70%" }}>
                      <Field
                        type="text"
                        name="mobileNo"
                        // label={<FormattedMessage
                        //   id="app.mobileNo"
                        //   defaultMessage="Mobile #"
                        // />}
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
                    <div style={{ width: "27%" }}>
                      <Field
                        name="countryDialCode1"
                        isColumnWithoutNoCreate
                        //label={tNow("Werktelefoon")}
                        label={<FormattedMessage
                          id="app.phone#"
                          defaultMessage="phone#"
                        />}
                        isColumn

                        selectType="dialCode"
                        component={SearchSelect}
                        inlineLabel
                        />
                    </div>
                    <div style={{ width: "70%" }}>
                      <Field
                        type="text"
                        name="phoneNo"
                        placeholder={tNow("Telefoon")}
                        // label={<FormattedMessage
                        //   id="app.phoneNo"
                        //   defaultMessage="Phone No"
                        // />}
                        component={InputComponent}
                        inlineLabel
                        width={"100%"}
                        isColumn
                        />
                    </div>
                  </FlexContainer>
                  <Spacer />

                  <div style={{ width: "100%" }}>
                    <Field
                      name="dateOfJoining"
                      label={<FormattedMessage
                        id="app.dateOfJoining"
                        defaultMessage="Date of Joining"
                      />}
                      isColumn
                      component={DatePicker}
                      value={values.dateOfJoining}
                       style={{
                        width: "100%",
                       }}
                    />
                  </div>
                </section><section className="rdm-new-employee-section"><h3>{tNow("Dienstverband")}</h3><Field name="reportingManager"
                    isColumnWithoutNoCreate
                    selectType="user"
                    //label={tNow("Leidinggevende")}
                    label={<FormattedMessage
                      id="app.reportingManager"
                      defaultMessage="Reporting Manager"
                    />}
                    component={SearchSelect}

                    isColumn
                   // value={values.reportingManager}
                    // defaultValue={{
                    //   label: `${this.props.userDetails.fullName || ""} `,
                    //   value: this.props.userDetails.userId,
                    // }}
                    inlineLabel
                   />
                   <Spacer style={{ marginTop: "1.5625em" }} />
                  <Field
                    name="designationTypeId"
                    //label={tNow("Functietitel")}
                    label={<FormattedMessage
                      id="app.designation"
                      defaultMessage="Designation"
                    />}
                    isColumnWithoutNoCreate
                    component={SearchSelect}
                    value={values.designationTypeId}
                    width={"100%"}
                    isColumn
                    selectType="designationType"
                     />
                  <Spacer />

                  {/* <FastField
                      name="department"
                      type="text"
                      label={tNow("Functie")}
                      options={["Hr"]}
                      component={SelectComponent}
                      inlineLabel
                      className="field"
                      isColumn
                      style={{
                        flexBasis: "80%",
                        height: "2.0625em",

                      }}
                    /> */}

                  <Field
                    name="departmentId"
                    // label={tNow("Functie")}
                    label={<FormattedMessage
                      id="app.department"
                      defaultMessage="Department"
                    />}
                    // placeholder={tNow("Selecteer")}
                    // optionLabel="departmentName"
                    // optionValue="departmentName"
                    // url={`${base_url}/department`}
                    // component={LazySelect}
                    isColumnWithoutNoCreate
                    component={SearchSelect}
                    value={values.departmentId}
                    selectType="departmentName"
                    isColumn
                    inlineLabel
                    />
                  <Spacer />

                  <FastField
                    name="level"
                    type="level"
                    // label={tNow("Niveau")}
                    label={<FormattedMessage
                      id="app.level"
                      defaultMessage="Level"
                    />}
                    options={["L1", "L2", "L3"]}
                    component={SelectComponent}
                    inlineLabel
                    className="field w-[80px]"
                    isColumn
                    />
                <Spacer style={{ marginTop: "1.5625em" }} />
                  <Field
                    name="workplace"
                    // label={tNow("Werkplek")}
                    label={<FormattedMessage
                      id="app.workplace"
                      defaultMessage="Work place"
                    />}
                    width={"100%"}
                    isColumn
                    component={InputComponent}
                     />
                   <Spacer style={{ marginTop: "1.5625em" }} />
                  <div>
                    <StyledLabel>
                      <FormattedMessage
                        id="app.jobtype"
                        defaultMessage="Job Type"
                      />
                      {/* Job Type */}

                    </StyledLabel>
                    <Radio.Group optionType="button" buttonStyle="solid" value={this.state.active} onChange={event => this.glassButtoClick(event.target.value)} options={[{ value: "Full Time", label: tNow("Voltijd") }, { value: "Part Time", label: tNow("Deeltijd") }]} />
                  </div>
                  <Spacer />
                  <div>
                    <StyledLabel><FormattedMessage
                      id="app.employeetype"
                      defaultMessage="Employee Type"
                    />
                      {/* Employee Type */}
                    </StyledLabel>
                    <Spacer />
                    <Radio.Group
                      name="radiogroup"
                      defaultValue={this.state.workType}
                    >
                      <Radio
                        value={"Employee"}
                        onChange={() => this.radioClick("employee")}
                      >
                        {/* Employee */}
                        <FormattedMessage
                      id="app.employee"
                      defaultMessage="Employee"
                    />
                      </Radio>
                      &nbsp;&nbsp;
                      <Radio
                        value={"contractor"}
                        onChange={() => this.radioClick("contractor")}
                      >
                        {/* Contractor */}
                         <FormattedMessage
                      id="app.contractor"
                      defaultMessage="Contractor"
                    />
                      </Radio>
                      &nbsp;&nbsp;
                      <Radio
                        value={"intern"}
                        onChange={() => this.radioClick("intern")}
                      >
                        {/* Intern */}
                         <FormattedMessage
                      id="app.intern"
                      defaultMessage="Intern"
                    />
                      </Radio>
                      &nbsp;&nbsp;
                      {/* <Radio
                        value={"staff"}
                        onChange={() => this.radioClick("staff")}
                      >
                        Staff
                      </Radio>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                      <Radio
                        value={"executive"}
                        onChange={() => this.radioClick("executive")}
                      >
                        Executives
                      </Radio>
                      &nbsp;&nbsp;
                      <Radio
                        value={"intern"}
                        onChange={() => this.radioClick("intern")}
                      >
                        Intern
                      </Radio>&nbsp;&nbsp; */}
                    </Radio.Group>
                  </div>
                </section></div>
              <Spacer style={{marginTop:"1.25em"}}/>
              {addingEmployeeError && <Alert type="error" showIcon message="Medewerker opslaan is mislukt. Je invoer is behouden." />}
              <FlexContainer justifyContent="flex-end">
                <Button
                  htmlType="submit"
                  type="primary"
                  loading={addingEmployee || isSubmitting}
                  disabled={loadingReferenceData || missingReferenceData}
                >
                  {/* Submit */}

                        <FormattedMessage
                      id="app.submit"
                      defaultMessage="submit"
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

const mapStateToProps = ({ auth, employee,designations,departments }) => ({
  userDetails: auth.userDetails,
  countries: auth.countries,
  currencies: auth.currencies,
  fetchingCountries: auth.fetchingCountries,
  fetchingCurrency: auth.fetchingCurrency,
  addingEmployee: employee.addingEmployee,
  addingEmployeeError: employee.addingEmployeeError,
  departmentId:departments.departmentId,
  designationTypeId:designations.designationTypeId,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators({
     addEmployee,
     getCountries,
     getCurrency,
     getDesignations,
      getDepartments,
  }, dispatch);
export default connect(mapStateToProps, mapDispatchToProps)(EmployeeForm);

function StatusIcon({ type, iconType, tooltip, status, size, onClick, role }) {
  const start = type;
  // console.log(start);
  //////debugger;
  if (status === type) {
    size = "1.875em";
  } else {
    size = "1em";
  }
  return (
    <Tooltip title={tooltip}>
      <Button
        ghost={status !== type}
        style={{
          padding: "0.375em",
          borderColor: "transparent",
          color: status === type ? "#1890ff" : "grey",
        }}
        onClick={onClick}
      >
        <i className={`fas ${iconType}`} style={{ fontSize: "1.375em" }}></i>
      </Button>
    </Tooltip>
  );
}
