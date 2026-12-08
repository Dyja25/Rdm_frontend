import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import MicIcon from '@mui/icons-material/Mic';
import { getAllSalesList } from "../../Opportunity/OpportunityAction"
import { FormattedMessage } from "react-intl";
import { Button, Radio, Switch, Tooltip } from "antd";
import { Formik, Form, Field,FastField } from "formik";
import * as Yup from "yup";
import { handleCallNotesModal } from "../CallAction";
import dayjs from "dayjs";
import { combineEventDateAndTime, activityEditValues } from "../../Event/eventDateTime";
import Spacer from "../../../Components/UI/Elements/Spacer.jsx";
import StyledLabel from "../../../Components/UI/Elements/StyledLabel.jsx";
import SearchSelect from "../../../Components/Forms/Formik/SearchSelect";
import { InputComponent } from "../../../Components/Forms/Formik/InputComponent";
import { SelectComponent } from "../../../Components/Forms/Formik/SelectComponent";
import { DatePicker } from "../../../Components/Forms/Formik/DatePicker";
import { TimePicker } from "../../../Components/Forms/Formik/TimePicker";

import {
  addCall,
  updateCall,
  deleteCall,
  handleCallModal,
} from "../CallAction";
import { handleChooserModal } from "../../Planner/PlannerAction";
import { FlexContainer } from "../../../Components/UI/Layout";
import { TextareaComponent } from "../../../Components/Forms/Formik/TextareaComponent";
import { StyledPopconfirm } from "../../../Components/UI/Antd";
import { getEmployeelist } from "../../Employees/EmployeeAction";
import { setClearbitCandidateData } from "../../Candidate/CandidateAction";

import { tNow } from "../../../Language/useT";
const ButtonGroup = Button.Group;

const green = "#39D1B4";
const yellow = "#FFD712";
/**
 *
 * yup validation scheme for creating a call
 */
const CallSchema = Yup.object().shape({
  callPurpose: Yup.string().trim().required("Vul een onderwerp in"),
  callType: Yup.string().required("Select call type"),
  callCategory: Yup.string().required("Input required !"),

  startDate: Yup.string()
    .nullable()
    .required("Input required !"),

  startTime: Yup.string()
    .nullable()
    .required("Input required !"),
  endTime: Yup.string()
    .nullable()
    .required("Input required !"),

  // reminder:Yup.string()
  // .nullable()
  // .required("Input required !"),
});

class CallForm extends Component {
  constructor(props) {
    super(props);
    this.initialStartDate = dayjs().startOf("day");
    this.state = {
      category: this.props.selectedCall
        ? this.props.selectedCall.callCategory
        : "New",
      selected: this.props.selectedCall
        ? this.props.selectedCall.callCategory
        : "New",
      Type: this.props.selectedCall
        ? this.props.selectedCall.callType
        : "Inbound",
      selectedType: this.props.selectedCall
        ? this.props.selectedCall.callType
        : "Inbound",
      reminder: true,
    };
  }
  handleCategoryChange = (data) => {

    this.setState({ category: data });
    this.setState({ selected: data });
  };

  handleTypeChange = (data) => {

    this.setState({ Type: data });
    this.setState({ selectedType: data });
  };

  handleReminderChange = (checked) => {
    this.setState({
      reminder: checked,
    });
  };

  handleCallback = () => {
    const { handleChooserModal, handleCallModal, callback } = this.props;
    handleChooserModal(false);
    handleCallModal(false);
    callback && callback();
    // resetForm();
  };

  componentDidMount() {
    this.props.getEmployeelist();
    this.props.getAllSalesList();
  }
  // componentDidMount() {
  //   this.props.getEmployeelist();
  //   // props.getsharePartnerUsers();
  // }

  render() {
    // employeeOption.map(
    //   (employees) => {
    //     if (!this.props.employes) return [];
    //     return (
    //       this.props.employees.length &&
    //       this.props.employees.map((user) => {
    //         return {
    //           label: `${user.firstName} ${user.lastName} ` || "",
    //           value: user.userId || "",
    //         };
    //       })
    //     );
    //   },
    //   [this.props.employees]
    // );
    const{
      // addNotesSpeechModal,
      handleCallNotesModal

    } = this.props;
    const employeesData = this.props.employees.map((item) => {
      return {
        label: `${item.fullName}`,
        value: item.employeeId,
      };
    });
    const salesNameOption = this.props.sales.map((item) => {
      return {
        label: `${item.fullName || ""}`,
        value: item.employeeId,
      };
    });
    console.log(this.state.category);
    const {
      user: { userId, firstName, middleName, fullName, lastName, timeZone },
      isEditing,
      prefillCall,
      addingCall,
      deleteCall,
      deletingCall,
      addCall,
      startDate,
      endDate,
      startTime,
      endTime,
      defaultContacts,
      ownerId,
      employeeId,
      defaultAccounts,
      updateCall,
      updatingCall,
      defaultOpportunities,
    } = this.props;
    console.log(defaultAccounts);
    console.log(defaultContacts);
    if (this.props.selectedCall) {
      var data = this.props.selectedCall.callCategory === "New" ? false : true;
    }

    return (
      <>
        <Formik
          // enableReinitialize
          initialValues={
            isEditing
              ? activityEditValues(prefillCall)
              : {
                callType: this.state.Type,
                callCategory: this.state.category,

                callPurpose: "",
                fullName: "",
                timeZone: timeZone,
                remindInd: this.state.reminder ? true : false,
                remindTime: "",
                candidate: "",
                completionInd: "Incomplete",
                startDate: startDate || this.initialStartDate,
                startTime: startTime || startDate || null,
                endDate: endDate || null,
                endTime: endTime || endDate || null,

                callResult: "",
                callDescription: "",

                ownerIds: [],
                assignedTo: userId ? userId : "",
                contactId:
                  defaultContacts && defaultContacts.length
                    ? defaultContacts[0].value
                    : "",


              }
          }
          validationSchema={CallSchema}
          onSubmit={(values, { setFieldError, setSubmitting }) => {
            if (addingCall || updatingCall) { setSubmitting(false); return; }
            const start = combineEventDateAndTime(values.startDate, values.startTime, values.timeZone);
            const end = combineEventDateAndTime(values.endDate || values.startDate, values.endTime, values.timeZone);
            if (!start || !end) {
              setSubmitting(false);
              setFieldError("startTime", "Kies een geldige datum, tijd en tijdzone.");
              return;
            }
            if (!dayjs(end).isAfter(dayjs(start))) {
              setSubmitting(false);
              setFieldError("endTime", "De eindtijd moet na de starttijd liggen.");
              return;
            }
            const payload = {
              ...values,
              callCategory: this.state.category,
              callType: this.state.Type,
              remindInd: this.state.reminder,
              startDate: start,
              endDate: end,
              startTime: 0,
              endTime: 0,
            };
            return isEditing
              ? updateCall(prefillCall.callId, payload, this.handleCallback)
              : addCall(payload, this.handleCallback);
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
            <Form className="form-background rdm-polished-form rdm-compact-call">
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div
                  style={{
                    height: "100%",
                    width: "45%",
                  }}
                >
                  <h3 className="rdm-call-section-title">{tNow("Gesprek plannen")}</h3>
                  <div className="rdm-form-choice-row">
                    <div>
                      <StyledLabel>
                        <FormattedMessage id="app.type" defaultMessage="Type" />
                      </StyledLabel>
                      <Radio.Group
                        aria-label={tNow("Type")}
                        optionType="button"
                        buttonStyle="solid"
                        value={this.state.selectedType}
                        onChange={(event) => this.handleTypeChange(event.target.value)}
                        options={[
                          { value: "Inbound", label: <FormattedMessage id="app.inbound" defaultMessage="Inbound" /> },
                          { value: "Outbound", label: <FormattedMessage id="app.outbound" defaultMessage="Outbound" /> },
                          { value: "Conference", label: <FormattedMessage id="app.conference" defaultMessage="Conference" /> },
                        ]}
                      />
                    </div>
                    <div>
                      <StyledLabel>
                        <FormattedMessage id="app.category" defaultMessage="Category" />
                      </StyledLabel>
                      <Radio.Group
                        aria-label={tNow("Categorie")}
                        optionType="button"
                        buttonStyle="solid"
                        value={this.state.selected}
                        onChange={(event) => this.handleCategoryChange(event.target.value)}
                        options={[
                          { value: "New", label: <FormattedMessage id="app.new" defaultMessage="New" /> },
                          { value: "Follow up", label: <FormattedMessage id="app.followup" defaultMessage="Follow up" /> },
                        ]}
                      />
                    </div>
                  </div>

                  <div className="rdm-call-field-gap" aria-hidden="true" />


              <FlexContainer justifyContent="space-between">
                    <div
                      style={{
                        width: "22%",
                        fontWeight: "bold",
                       // marginTop: "2px",
                      }}
                    >
                    {/* Mode */}
                    <FormattedMessage
                                        id="app.mode"
                                        defaultMessage="Mode"
                                      />
                      <Switch
                        style={{
                        marginLeft: "0.3125em"
                       }}
                       name="mode"
                        //  onChange={this.handleWhatsApp}
                        // checked={this.state.whatsapp}
                        checkedChildren="Audio"
                        unCheckedChildren="Video"
                      />
                    </div>

                       <div style={{ width: "34%" }}>
                      <FastField
                        name="modeType"
                        label={<FormattedMessage
                                        id="app.channel"
                                        defaultMessage="Channel"
                                      />}
                        isColumn
                        // margintop={"0em"}
                        options={[
                             "Zoom Call",
                              "Whatsapp call",
                              "Google Meet",
                              "Others",
                        ]}
                        component={SelectComponent}
                        inlineLabel
                        className="w-full"
    style={{ width: "100%" }}
                      />
                    </div>
                      <div style={{ width: "40%", }}>
                      <FastField
                        type="text"
                        name="modeLink"
                        placeholder={tNow("Koppeling")}
                        // label={
                        //   <FormattedMessage
                        //     id="app.mobileNo"
                        //     defaultMessage="Mobile #"
                        //   />
                        // }
                        component={InputComponent}
                        inlineLabel
                        width={"100%"}
                        style={{ flexBasis: "30%" }}
                        isColumn
                      />
                    </div>




                  </FlexContainer>
                  <div className="rdm-call-field-gap" aria-hidden="true" />

                  <Field
                    isRequired
                    name="callPurpose"
                    // label={tNow("Onderwerp")}
                    label={
                      <FormattedMessage
                        id="app.subject"
                        defaultMessage="Subject"
                      />
                    }
                    component={InputComponent}
                    isColumn
                    width={"100%"}
                    inlineLabel
                  />
                  <div className="rdm-call-field-gap" aria-hidden="true" />
                  <Field
                    name="startDate"
                    // label={tNow("Datum")}
                    label={
                      <FormattedMessage id="app.date" defaultMessage="Date" />
                    }
                    component={DatePicker}
                    isColumn
                    width={"100%"}
                    value={values.startDate}
                    inlineLabel
                    style={{
                      width: "100%",
                    }}
                  />
                  <div className="rdm-call-field-gap" aria-hidden="true" />

                  <FlexContainer justifyContent="space-between">
                    <div style={{ width: "47%" }}>
                      <Field
                        name="startTime"
                        // label={tNow("Starttijd")}
                        label={
                          <FormattedMessage
                            id="app.starttime"
                            defaultMessage="Start Time"
                          />
                        }
                        component={TimePicker}
                        isRequired
                        isColumn
                        value={values.startTime}
                        inlineLabel
                        style={{
                          width: "100%",
                        }}
                      />
                    </div>
                    <div style={{ width: "47%" }}>
                      <Field
                        name="endTime"
                        // label={tNow("Eindtijd")}
                        label={
                          <FormattedMessage
                            id="app.endtime"
                            defaultMessage="End Time"
                          />
                        }
                        component={TimePicker}
                        isRequired
                        isColumn
                        value={values.endTime}
                        // inlineLabel
                        style={{
                          width: "100%",
                        }}
                      />
                    </div>
                  </FlexContainer>
                  <div className="rdm-call-field-gap" aria-hidden="true" />

                  <Field
                    isRequired
                    defaultValue={{ label: timeZone, value: userId }}
                    name="timeZone"
                    isColumnWithoutNoCreate
                    //label={tNow("Tijdzone")}
                    label={
                      <FormattedMessage
                        id="app.timezone"
                        defaultMessage="Time Zone"
                      />
                    }
                    selectType="timeZone"
                    isColumn
                    value={values.timeZone}
                    component={SearchSelect}
                    inlineLabel
                  />
                  <div className="rdm-call-field-gap" aria-hidden="true" />
                  {startDate ? (
                    <span>
                      {dayjs(startDate).isBefore(dayjs()) && (
                        <span>
                          <b>
                            <FormattedMessage
                              id="app.thiscalloccursinthepast!"
                              defaultMessage="This Call occurs in the past !"
                            />
                          </b>
                        </span>
                      )}
                    </span>
                  ) : (
                    <span>
                      {dayjs(values.startDate).isBefore(dayjs()) && (
                        <span>
                          <b>
                            {" "}
                            <FormattedMessage
                              id="app.thiscalloccursinthepast!"
                              defaultMessage="This Call occurs in the past !"
                            />
                          </b>
                        </span>
                      )}
                    </span>
                  )}
                </div>
                <div
                  style={{
                    height: "100%",
                    width: "45%",
                  }}
                >
                  <div className="rdm-call-field-gap" aria-hidden="true" />
                  <h3 className="rdm-call-section-title">{tNow("Deelnemers en notities")}</h3>
                  <Field
                    name="assignedTo"
                    selectType="employee"
                    isColumnWithoutNoCreate
                    // label={tNow("Toegewezen aan")}
                    label={
                      <FormattedMessage
                        id="app.assignedto"
                        defaultMessage="Assigned to"
                      />
                    }
                    // component={SearchSelect}
                    isColumn
                    // value={values.employeeId}
                    // defaultValue={{
                    //   label: `${firstName || ""} ${middleName ||
                    //     ""} ${lastName || ""}`,
                    //   value: employeeId,
                    // }}
                    component={SelectComponent}
                    options={Array.isArray(employeesData) ? employeesData : []}
                    inlineLabel
                  />
                  <div className="rdm-call-field-gap" aria-hidden="true" />
                  <Field
                    // name="employeeId"
                    name="ownerIds"
                    // label={tNow("Deelnemers")}
                    label={
                      <FormattedMessage
                        id="app.include"
                        defaultMessage="Include"
                      />
                    }
                    mode
                    // isRequired
                    // width={"100%"}
                    placeholder={tNow("Selecteer")}
                     className="w-full"
    style={{ width: "100%" }}
                    component={SelectComponent}
                    options={Array.isArray(employeesData) ? employeesData : []}
                    value={values.ownerIds}
                    defaultValue={{
                      label: `${fullName || ""} `,
                      value: employeeId,
                    }}
                  />
                  <div className="rdm-call-field-gap" aria-hidden="true" />
                  <Field
                    name="contactId"
                    selectType="contactList"
                    isColumnWithoutNoCreate
                    // label={tNow("Contactpersoon")}
                    label={
                      <FormattedMessage
                        id="app.contact"
                        defaultMessage="Contact"
                      />
                    }
                    component={SearchSelect}
                    isColumn
                    value={values.contactId}
                    isDisabled={defaultContacts}
                    defaultValue={defaultContacts ? defaultContacts : null}
                    inlineLabel

                  />
                  <div className="rdm-call-field-gap" aria-hidden="true" />
                  <Field
                  disabled={true}

                    name="candidateId"
                        selectType="candidateList"
                   // type="text"
                    label={tNow("Talent")}
                    placeholder={tNow("Begin met typen om te zoeken…")}
                    isColumnWithoutNoCreate
                    setClearbitCandidateData={this.props.setClearbitCandidateData}
                    component={SearchSelect}
                    inlineLabel

                  />
                  {/* <Field
                    name="employeeId"
                    selectType="employee"
                    label={tNow("Contactpersoon vendor")}
                    component={SearchSelect}
                    margintop={"4px"}
                    isColumn
                    value={values.employeeId}
                    defaultValue={{
                      label: `${firstName || ""} ${middleName ||
                        ""} ${lastName || ""}`,
                      value: employeeId,
                    }}
                    inlineLabel
                    style={{ flexBasis: "80%" }}
                  />
                  <Spacer style={{ marginTop: "1.25em" }} /> */}
                  <div className="rdm-call-field-gap" aria-hidden="true" />
                  <Field
                    name="callDescription"
                    // label={tNow("Notities")}
                    label={
                      <FormattedMessage id="app.notes" defaultMessage="Notes" />

                    }
                    isColumn
                    width={"100%"}
                    component={TextareaComponent}
                    inlineLabel
                  />
                        <Tooltip title={tNow("Spraak naar tekst")}>
                      <span
                   onClick={()=>handleCallNotesModal(true)}>
                  {/* <FontAwesomeIcon
                   icon={solid("microphone")}/> */}
                   <MicIcon/>

                  </span>
                  </Tooltip>

                  <div className="rdm-call-field-gap" aria-hidden="true" />
                  <FlexContainer justifyContent="space-between">
                    <div style={{ width: "47%", fontWeight: "bold" }}>
                      <FlexContainer justifyContent="space-between">
                        <div>
                          <StyledLabel>
                            {/* Set Reminder */}
                             <FormattedMessage id="app.setReminder" defaultMessage="Set Reminder" />
                            </StyledLabel>
                        </div>
                        <div>

                          <Switch
                            // style={{ width: "60px" }}
                            onChange={this.handleReminderChange}
                            checked={this.state.reminder}
                            checkedChildren="Yes"
                            unCheckedChildren="No"
                          />
                        </div>
                      </FlexContainer>
                    </div>
                    <div style={{ width: "30%", fontWeight: "bold" }}>
                      {this.state.reminder ? (
                        <div>
                          <Field
                            // isRequired
                            name="remindTime"
                            // label={tNow("Herinnering")}
                            label={
                              <FormattedMessage id="app.reminder" defaultMessage="Reminder" />
                            }
                            width={"100%"}
                            component={SelectComponent}
                            options={[
                              "15 min",
                              "30 min",
                              "45 min",
                              "1 hour",
                              "2 hour",
                            ]}
                            defaultValue="30 min"
                            isColumn
                            inlineLabel
                            className="w-full"
    style={{ width: "100%" }}
                          />
                        </div>
                      ) : null}
                    </div>
                  </FlexContainer>
                </div>
              </div>
              <div className="rdm-call-field-gap" aria-hidden="true" />

              <FlexContainer justifyContent="flex-end">
                {isEditing && (
                  <>
                    <StyledPopconfirm
                      // title={tNow("Wil je dit verwijderen?")}
                      title={
                        <FormattedMessage
                          id="app.doyouwanttodelete?"
                          defaultMessage="Do you want to delete?"
                        />
                      }
                      onConfirm={() => deleteCall(prefillCall.callId)}
                    >
                      <Button
                        type="danger"
                        htmlType="submit"
                        loading={deletingCall}
                      >
                        {/* Delete */}
                        <FormattedMessage
                          id="app.delete"
                          defaultMessage="Delete"
                        />
                      </Button>
                    </StyledPopconfirm>
                  </>
                )}
                &nbsp;
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={isSubmitting || (isEditing ? updatingCall : addingCall)}
                >
                  {isEditing ? (
                    "Update"
                  ) : (
                    // "Create"
                    <FormattedMessage id="app.create" defaultMessage="Create" />
                  )}
                </Button>
              </FlexContainer>
            </Form>
          )}
        </Formik>
      </>
    );
  }
}

{/* <CallNotesModal
candidate={this.props.candidate}
handleCallNotesModal={handleCallNotesModal}
addNotesSpeechModal={addNotesSpeechModal}
//addCandidateSpeechModal={addCandidateSpeechModal}
//addCandidateSpeechModal:candidate.addCandidateSpeechModal,
/> */}
const mapStateToProps = ({ auth, call, employee, opportunity, candidate }) => ({
  addingCall: call.addingCall,
  updatingCall: call.updatingCall,
  user: auth.userDetails,
  deletingCall: call.deleteCall,
  sales: opportunity.sales,
  employees: employee.employees,
  addNotesSpeechModal:call.addNotesSpeechModal,
  candidateId: candidate.clearbitCandidate.candidateId,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      addCall,
      handleChooserModal,
      getAllSalesList,
      updateCall,
      handleCallModal,
      deleteCall,
      getEmployeelist,
      setClearbitCandidateData,
      handleCallNotesModal,

    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(CallForm);
