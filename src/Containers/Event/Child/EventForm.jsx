import { Component } from "react";
import { connect } from "react-redux";
import { FormattedMessage } from "react-intl";
import { bindActionCreators } from "redux";
import { Button, Switch } from "antd";
import { Formik, Form, Field, FieldArray } from "formik";
import * as Yup from "yup";
import dayjs from "dayjs";
import Spacer from "../../../Components/UI/Elements/Spacer.jsx";
import StyledLabel from "../../../Components/UI/Elements/StyledLabel.jsx";

import SearchSelect from "../../../Components/Forms/Formik/SearchSelect";
import { InputComponent } from "../../../Components/Forms/Formik/InputComponent";
import AddressFieldArray from "../../../Components/Forms/Formik/AddressFieldArray.jsx";
import { SelectComponent } from "../../../Components/Forms/Formik/SelectComponent";
import { DatePicker } from "../../../Components/Forms/Formik/DatePicker";
import { TimePicker } from "../../../Components/Forms/Formik/TimePicker";
import {
  addEvent,
  deleteEvent,
  updateEvent,
  handleEventModal,
} from "../EventAction";
import { handleChooserModal } from "../../Planner/PlannerAction";
import { FlexContainer } from "../../../Components/UI/Layout";
import { TextareaComponent } from "../../../Components/Forms/Formik/TextareaComponent";
import { StyledPopconfirm } from "../../../Components/UI/Antd";
import { getEmployeelist } from "../../Employees/EmployeeAction";
import { getEvents } from "../../Settings/Event/EventAction";
import CandidateClearbit from "../../../Components/Forms/Autocomplete/CandidateClearbit";
import { setClearbitCandidateData } from "../../Candidate/CandidateAction";
import { combineEventDateAndTime, activityEditValues } from "../eventDateTime";

import { tNow } from "../../../Language/useT";
/**
 * yup validation scheme for creating a opportunity
 */
const EventSchema = Yup.object().shape({
  eventTypeId: Yup.string().required("Select event type"),
  eventSubject: Yup.string().required("This field is required !"),
  timeZone: Yup.string().required("Input required !"),
  // endDate: Yup.string()
  //   .nullable()
  //   .required("Input required !"),
  startTime: Yup.mixed()
    .nullable()
    .required("Input required !")
    .test("valid-start-time", "Start time is invalid", (value) => dayjs(value).isValid()),
  endTime: Yup.mixed()
    .nullable()
    .required("Input required !")
    .test("valid-end-time", "End time is invalid", (value) => dayjs(value).isValid()),
  startDate: Yup.string()
    .nullable()
    .required("Input required !"),

  // remindTime:Yup.string()
  // .nullable()
  // .required("Input required !"),

  // association: Yup.object()
  //   .shape(
  //     {
  //       contactIds: Yup.string().when("accountIds", {
  //         is: (accountIds) => !accountIds,
  //         then: Yup.string().required("Contact or Company required"),
  //       }),
  //       accountIds: Yup.string().when("contactIds", {
  //         is: (contactIds) => !contactIds,
  //         then: Yup.string().required("Company or Contact required"),
  //       }),
  //     },
  //     ["contactIds", "accountIds"]
  //   )
  // .required(""),
});

class EventForm extends Component {
  constructor(props) {
    super(props);
    this.initialStartDate = dayjs().startOf("day");
    this.state = {
      reminder: true,
    };
  }
  handleCallback = () => {
    const { handleChooserModal, handleEventModal, callback } = this.props;
    handleChooserModal(false);
    handleEventModal(false);
    callback && callback();
  };
  handleReminderChange = (checked) => {
    this.setState({
      reminder: checked,
    });
  };
  componentDidMount() {
    this.props.getEmployeelist();
    this.props.getEvents();
  }

  render() {
    const employeesData = this.props.employees.map((item) => {
      return {
        label: `${item.salutation || ""} ${item.firstName ||
          ""} ${item.middleName || ""} ${item.lastName || ""}`,
        value: item.employeeId,
      };
    });
    const {
      user: { userId, firstName, middleName, lastName, timeZone },
      isEditing,
      prefillEvent,
      addingEvent,
      addEvent,
      deletingEvent,
      deleteEvent,
      startDate,
      endDate,
      startTime,
      endTime,
      defaultContacts,
      ownerId,
      defaultAccounts,
      eventType,
      updateEvent,
      updatingEvent,
      defaultOpportunities,
      creatorId,
      employeeId,
    } = this.props;
    console.log(defaultAccounts);
    return (
      <>
        <Formik
          enableReinitialize
          initialValues={
            isEditing
              ? activityEditValues(prefillEvent)
              : {
                eventType: "",
                eventTypeId: "",
                eventSubject: "",
                eventVenue: "",
                remindAt: "",
                notificationEmail: false,
                eventDescription: "",
                timeZone: timeZone,
                startDate: startDate || this.initialStartDate,
                startTime: startTime || startDate || null,
                endDate: endDate || null,
                endTime: endTime || endDate || null,
                note: "",
                eventStatus: "",
                allDayInd: true,

                repeatStartDate: "",
                completionInd: "Incomplete",
                repeatEndDate: "",
                repeat_ind: false,
                address: [
                  {
                    addressType: "",
                    address1: "",
                    address2: "",
                    town: "",
                    street: "",
                    city: "",
                    houseNo:"",
                    postalCode: "",
                    country: "",
                    latitude: "",
                    longitude: "",
                  },
                ],
                employeesIds: [],
                assignedTo: "",
                ownerIds:[],
              }
          }
          validationSchema={EventSchema}
          onSubmit={(values, { setFieldError, setSubmitting }) => {
            if (addingEvent || updatingEvent) { setSubmitting(false); return; }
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
              assignedTo: values.assignedTo || userId,
              startDate: start,
              endDate: end,
              startTime: 0,
              endTime: 0,
              remindInd: this.state.reminder,
            };
            return isEditing
              ? updateEvent(prefillEvent.eventId, payload, this.handleCallback)
              : addEvent(payload, this.handleCallback);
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
            <Form className="rdm-event-form">
              <div className="rdm-event-form-grid">
                <section className="rdm-event-form-section">
                  <div className="rdm-event-section-heading">

                    <div><h3>{tNow("Afspraakgegevens")}</h3><p>{tNow("Onderwerp, planning en tijdzone.")}</p></div>
                  </div>
                  <div className="rdm-event-fields">
                  <div className="rdm-event-select-field">
                    <Field
                      isRequired
                      name="eventTypeId"
                    //label={tNow("Type")}
                    label={
                      <FormattedMessage
                        id="app.type"
                        defaultMessage="Type"
                      />
                    }
                    component={SearchSelect}
                    isColumnWithoutNoCreate
                    selectType="eventType"
                    value={values.eventTypeId}
                    isColumn
                    // options={["Meeting", "Conference", "Webinar", "Workshop"]}
                      inlineLabel
                    />
                  </div>

                  <Field
                    isRequired
                    name="eventSubject"
                    //label={tNow("Onderwerp")}
                    label={
                      <FormattedMessage
                        id="app.subject"
                        defaultMessage="Subject"
                      />
                    }
                    isColumn
                    width={"100%"}
                    component={InputComponent}
                    inlineLabel
                  />
                  <Spacer style={{ marginTop: "1.25em" }} />
                  <div>
                    <div className="rdm-event-inline-fields">
                      <div>
                        <Field
                          isRequired
                          name="startDate"
                          //label={tNow("Start")}
                          label={
                            <FormattedMessage
                              id="app.startdate"
                              defaultMessage="Start Date"
                            />
                          }
                          isColumn
                          component={DatePicker}
                          value={values.startDate}
                          inlineLabel
                          style={{
                            width: "100%",
                          }}
                        />
                      </div>
                      <div>
                        <Field
                          isRequired
                          name="startTime"
                          // label={tNow("Starttijd")}
                          label={
                            <FormattedMessage
                              id="app.starttime"
                              defaultMessage="Start Time"
                            />
                          }
                          isColumn
                          component={TimePicker}
                            value={values.startTime}
                          inlineLabel
                          style={{
                            width: "100%",
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="rdm-event-inline-fields">
                    <div>
                      <Field
                        isRequired
                        name="endDate"
                        // label={tNow("Einde")}
                        label={
                          <FormattedMessage
                            id="app.enddate"
                            defaultMessage="End Date"
                          />
                        }
                        component={DatePicker}
                        isColumn
                        value={values.endDate || values.startDate}
                        defaultValue={dayjs("2015-01-01")}
                        inlineLabel
                        style={{
                          width: "100%",
                        }}
                        disabledDate={(currentDate) => {
                          if (values.startDate) {
                            if (
                              dayjs(currentDate).isBefore(
                                dayjs(values.startDate)
                              )
                            ) {
                              return true;
                            } else {
                              return false;
                            }
                          }
                        }}
                      />
                    </div>
                    <div>
                      <Field
                        isRequired
                        name="endTime"
                        //label={tNow("Eindtijd")}
                        label={
                          <FormattedMessage
                            id="app.endtime"
                            defaultMessage="End Time"
                          />
                        }
                        isColumn
                        component={TimePicker}
                        value={values.endTime}
                        inlineLabel
                        style={{
                          width: "100%",
                        }}
                      />
                    </div>
                  </div>

                  {/* <Spacer style={{ marginBottom: "0.9375em" }} /> */}

                  <div className="rdm-event-select-field">
                    <Field
                      isRequired
                      defaultValue={{ label: timeZone, value: userId }}
                    isColumnWithoutNoCreate
                    name="timeZone"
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
                  </div>

                  <Field
                    name="eventDescription"
                    //label={tNow("Notities")}
                    label={
                      <FormattedMessage
                        id="app.notes"
                        defaultMessage="Notes"
                      />
                    }
                    isColumn
                    width={"100%"}
                    component={TextareaComponent}
                    inlineLabel
                  />

                  {startDate ? (
                    <span>
                      {dayjs(startDate).isBefore(dayjs()) && (
                        <span className="rdm-event-warning">
                          <b>
                            <FormattedMessage
                        id="app.thiseventoccursinthepast!"
                        defaultMessage="This Event occurs in the past"
                      /></b>
                        </span>
                      )}
                    </span>
                  ) : (
                    <span>
                      {dayjs(values.startDate).isBefore(dayjs()) && (
                        <span className="rdm-event-warning">
                          <b>
                            {/* This Event occurs in the past ! */}
                            <FormattedMessage
                        id="app.thiseventoccursinthepast!"
                        defaultMessage="This Event occurs in the past"
                      />
                          </b>
                        </span>
                      )}
                    </span>
                  )}
                  </div>
                </section>
                <section className="rdm-event-form-section">
                  <div className="rdm-event-section-heading">

                    <div><h3>{tNow("Deelnemers & locatie")}</h3><p>{tNow("Wijs de afspraak toe en voeg een adres toe.")}</p></div>
                  </div>
                  <div className="rdm-event-fields">
                  <div className="rdm-event-select-field">
                  {this.props.partnerLogin === "Yes" &&
                    this.props.department === "Partner" ? (
                    <Field
                      type="text"
                      name="assignedTo"
                      isColumnWithoutNoCreate
                      // label={tNow("Toegewezen aan")}

                      label={
                        <FormattedMessage
                          id="app.assignedto"
                          defaultMessage="Assigned to"
                        />
                      }
                      isColumn
                      width={"100%"}
                      disabled
                      value={this.props.creatorName}
                      component={InputComponent}
                      inlineLabel
                    />
                  ) : (
                    <Field
                      name="employeesId"
                      isColumnWithoutNoCreate

                      selectType="employee"
                      // label={tNow("Toegewezen aan")}
                      label={
                        <FormattedMessage
                          id="app.assignedto"
                          defaultMessage="Assigned to"
                        />
                      }
                      component={SearchSelect}
                      isColumn
                      value={values.employeeId}
                      defaultValue={{
                        label: `${firstName || ""} ${middleName ||
                          ""} ${lastName || ""}`,
                        value: employeeId,
                      }}
                      inlineLabel

                    />
                  )}
                  </div>

                  <div className="rdm-event-select-field">
                    <Field
                      disabled={true}

                    name="candidateId"
                        selectType="candidateList"
                   // type="text"
                    label={tNow("Talent")}
                    placeholder={tNow("Begin met typen om te zoeken…")}
                    isColumnWithoutNoCreate
                    setClearbitCandidateData={this.props.setClearbitCandidateData}
                    component={CandidateClearbit}
                      inlineLabel
                    />
                  </div>

                  <FieldArray
                    name="address"
                    render={(arrayHelpers) => (
                      <AddressFieldArray
                        singleAddress
                        arrayHelpers={arrayHelpers}
                        values={values}
                      />
                    )}
                  />

                  <div className="rdm-event-reminder-panel">
                    <div className="rdm-event-reminder-toggle">
                      <FlexContainer justifyContent="space-between">
                        <div>
                          <StyledLabel >
                            {/* Set Reminder */}
                            <FormattedMessage
                          id="app.setReminder"
                          defaultMessage="Set Reminder"
                        />
                             </StyledLabel>
                        </div>
                        <div>
                          {/* <FlexContainer justifyContent="space-between"> */}

                          <Switch
                            onChange={this.handleReminderChange}
                            checked={this.state.reminder}
                            checkedChildren={<FormattedMessage
                                                                              id="app.yes"
                                                                              defaultMessage="Yes"
                                                                            />}
                            unCheckedChildren={<FormattedMessage
                                                                              id="app.no"
                                                                              defaultMessage="No"
                                                                            />}
                          />
                        </div>
                      </FlexContainer>
                    </div>
                    <div className="rdm-event-reminder-select">
                      {this.state.reminder ? (
                        <div>
                          <Field
                            // isRequired
                            name="remindTime"
                            // label={tNow("Herinnering")}
                            label={
                              <FormattedMessage
                          id="app.reminder"
                          defaultMessage="Reminder"
                        />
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
                            defaultValue='30 min'
                            isColumn
                            inlineLabel
                            className="w-full"
    style={{ width: "100%" }}
                          />
                        </div>

                      ) : null}
                    </div>
                  </div>
                  </div>
                </section>
              </div>
              <div className="rdm-event-form-footer">
                {isEditing && (
                  <>
                    <StyledPopconfirm
                      title={tNow("Wil je dit verwijderen?")}
                      onConfirm={() => deleteEvent(prefillEvent.eventId)}
                    >
                      <Button
                        type="danger"
                        htmlType="submit"
                        Loading={deletingEvent}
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
                <Button htmlType="button" onClick={() => this.props.handleEventModal(false)}>
                  Annuleren
                </Button>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={isSubmitting || (isEditing ? updatingEvent : addingEvent)}
                >
                  {isEditing ? "Update" :
                    // "Create"
                    <FormattedMessage
                      id="app.create"
                      defaultMessage="Create"
                    />
                  }
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </>
    );
  }
}


const mapStateToProps = ({ auth, event, employee, events, candidate }) => ({
  addingEvent: event.addingEvent,
  updatingEvent: event.updatingEvent,
  user: auth.userDetails,
  deletingEvent: event.deleteEvent,
  employees: employee.employees,
  events: events.events,
  candidateId: candidate.clearbitCandidate.candidateId,

});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      addEvent,
      deleteEvent,
      updateEvent,
      handleChooserModal,
      handleEventModal,
      getEmployeelist,
      getEvents,
      setClearbitCandidateData
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(EventForm);
