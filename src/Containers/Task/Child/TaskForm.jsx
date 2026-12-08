import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { Button, Switch } from "antd";
import { FormattedMessage } from "react-intl";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import dayjs from "dayjs";
import Spacer from "../../../Components/UI/Elements/Spacer.jsx";

import SearchSelect from "../../../Components/Forms/Formik/SearchSelect";
import { InputComponent } from "../../../Components/Forms/Formik/InputComponent";

import { SelectComponent } from "../../../Components/Forms/Formik/SelectComponent";

import { DatePicker } from "../../../Components/Forms/Formik/DatePicker";
import { TimePicker } from "../../../Components/Forms/Formik/TimePicker";
import {
  addTask,
  updateTask,
  handleTaskModal,
  deleteTask,
} from "../TaskAction";
import { handleChooserModal } from "../../Planner/PlannerAction";
import StyledLabel from "../../../Components/UI/Elements/StyledLabel.jsx";
// import { getOppoStages } from "../../Settings/SettingsAction";
import { FlexContainer } from "../../../Components/UI/Layout";
import { TextareaComponent } from "../../../Components/Forms/Formik/TextareaComponent";
import { Radio } from "antd";
import { StyledPopconfirm } from "../../../Components/UI/Antd";
import { getEmployeelist } from "../../Employees/EmployeeAction";
import "../../../Components/Forms/Autocomplete/CandidateClearbit";
import { setClearbitCandidateData } from "../../Candidate/CandidateAction";
import { tNow } from "../../../Language/useT";
/**
 * yup validation scheme for creating a opportunity
 */
const TaskSchema = Yup.object().shape({
  taskName: Yup.string().trim().required("Name is required"),
  taskTypeId: Yup.string().required("Type is required"),
  startDate: Yup.mixed().required("Start date is required"),
  startTime: Yup.mixed().required("Start time is required").test("valid-start-time", "Start time is invalid", (value) => dayjs(value).isValid()),
  endTime: Yup.mixed().required("End time is required").test("valid-end-time", "End time is invalid", (value) => dayjs(value).isValid()),
});

class TaskForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      active: this.props.selectedTask
        ? this.props.selectedTask.taskStatus
        : "To Start",
      priority: this.props.selectedTask
        ? this.props.selectedTask.priority
        : "High",

      Type: this.props.selectedTask
        ? this.props.selectedTask.taskType
        : "Email",
      selectedType: this.props.selectedTask
        ? this.props.selectedTask.taskType
        : "Email",
      reminder: true,
    };
  }

  handleTypeChange = (data) => {

    this.setState({ Type: data });
    this.setState({ selectedType: data });
  };
  glassButtoClick = (type) => {
    this.setState({ active: type });
    // alert(this.state.active)
  };

  handleReminderChange = (checked) => {
    this.setState({
      reminder: checked,
    });
  };

  handleCallback = () => {
    const { handleChooserModal, handleTaskModal, callback } = this.props;
    handleChooserModal(false);
    handleTaskModal(false);
    callback && callback();
  };
  // componentDidMount() {
  //   this.props.getOppoStages();
  // }

  handleButtonClick = (type) => {
    this.setState({ priority: type });
    // alert(this.state.priority)
  };
  componentDidMount() {
    this.props.getEmployeelist();
  }
  render() {
    const today = dayjs();
    var todayDate = new Date();
    console.log(today);
    const {
      user: { userId, firstName, middleName, lastName, timeZone },
      addingTask,
      isEditing,
      prefillTask,
      addTask,
      startDate,
      endDate,
      deleteTask,
      deletingTask,
      defaultContacts,
      ownerId,
      defaultAccounts,
      updateTask,
      updatingTask,
      startTime,
      endTime,
      defaultOpportunities,
      // oppoStages,
      employeeId,
      taskTypeId,
    } = this.props;
    // console.log(isEditing);
    // console.log(prefillTask);
    // console.log(addTask);
    // console.log(defaultContacts);

    // console.log(oppoStages);

    // function getStagesOptions(filterOptionKey, filterOptionValue) {
    //   console.log(filterOptionKey, filterOptionValue);
    //   const stagesOptions =
    //     oppoStages.length &&
    //     oppoStages
    //       .filter((option) => {
    //         //////debugger
    //         // console.log(option);
    //         // console.log(option.processId);
    //         // console.log(filterOptionValue[0]);
    //         if (option.opportunityId === filterOptionValue[0]) {
    //           return option;
    //         }
    //       })
    //       .map((option) => ({
    //         label: option.stageName || "",
    //         value: option.stageId,
    //       }));
    //   //////debugger

    //   return stagesOptions;
    // }

    return (
      <>
        <Formik
          enableReinitialize
          initialValues={
            isEditing
              ? prefillTask
              : {
                taskType: "",
                taskName: "",
                // remindAt: "",
                // notificationEmail: false,
                taskDescription: "",
                timeZone: timeZone,
                // taskClosureDate: "",
                startDate: startDate || dayjs(),
                endDate: endDate || null,
                taskStatus: this.state.active,
                // userId: this.props.userId,
                priority: this.state.priority,
                unit: "",
                unitValue: "",
                department: "",
                remindInd: this.state.reminder ? true : false,
                remindTime: "",
                level: "",
                repeatInd: false,
                repeatType: "",
                repeatStartDate: "",
                repeatEndDate: "",
                ownerIds: [],
                startTime: startTime || startDate || null,
                endTime: endTime || endDate || null,
                employeesId: [],

                taskTypeId: "",
              }
          }
          validationSchema={TaskSchema}
          onSubmit={(values, { resetForm }) => {
            ////debugger;
            console.log(values);
            console.log(values.startDate);
            let timeZoneFirst = values.timeZone;
            console.log(timeZone);

            let mytimeZone = timeZoneFirst.substring(4, 10);
            console.log(mytimeZone);
            var a = mytimeZone.split(":");
            console.log(a);
            var timeZoneminutes = +a[0] * 60 + +a[1];
            console.log(timeZoneminutes);
            if (!values.endDate) {
              values.endDate = values.startDate;
            }
            let newStartDate = dayjs(values.startDate).format("YYYY-MM-DD");
            console.log(newStartDate);
            //Time calculation
            let firstStartTime = dayjs(values.startTime).format(
              "HH:mm:ss.SSS[Z]"
            ); // getting start time from form input
            console.log(firstStartTime);
            let firstStartHours = firstStartTime.substring(0, 5); // getting only hours and minutes
            console.log(firstStartHours);

            let timeEndPart = firstStartTime.substring(5, 13); // getting seconds and rest
            console.log(timeEndPart);

            var firstStartTimeSplit = firstStartHours.split(":"); // removing the colon
            console.log(firstStartTimeSplit);
            var minutes =
              +firstStartTimeSplit[0] * 60 + +firstStartTimeSplit[1]; // converting hours into minutes
            console.log(minutes);

            var firstStartTimeminutes = minutes - timeZoneminutes; // start time + time zone
            console.log(firstStartTimeminutes);

            let h = Math.floor(firstStartTimeminutes / 60); // converting to hours
            let m = firstStartTimeminutes % 60;
            h = h < 10 ? "0" + h : h;
            m = m < 10 ? "0" + m : m;
            let finalStartTime = `${h}:${m}`;

            let newStartTime = `${finalStartTime}${timeEndPart}`;

            let newEndDate = dayjs(values.endDate).format("YYYY-MM-DD");
            let firstEndTime = dayjs(values.endTime).format("HH:mm:ss.SSS[Z]"); // getting start time from form input
            let firstEndHours = firstEndTime.substring(0, 5); // getting only hours and minutes
            var firstEndTimeSplit = firstEndHours.split(":"); // removing the colon
            var endMinutes = +firstEndTimeSplit[0] * 60 + +firstEndTimeSplit[1]; // converting hours into minutes
            console.log(endMinutes);
            var firstEndTimeminutes = Math.abs(endMinutes - timeZoneminutes); // start time + time zone
            console.log(firstEndTimeminutes);
            let hr = Math.floor(firstEndTimeminutes / 60); // converting to hours
            let mi = firstEndTimeminutes % 60;
            hr = hr < 10 ? "0" + hr : hr;
            mi = mi < 10 ? "0" + mi : mi;
            let finalEndTime = `${hr}:${mi}`;

            let newEndTime = `${finalEndTime}${timeEndPart}`;

            isEditing
              ? updateTask(
                prefillTask.taskId,
                {
                  ...values,
                  taskType: "",
                  taskStatus: this.state.active,
                  priority: this.state.priority,
                  // association: {
                  //   ...values.association,
                  //   contactIds:
                  //     defaultContacts === values.association.contactIds
                  //       ? []
                  //       : [values.association.contactIds],
                  //   opportunityIds:
                  //     defaultOpportunities === values.opportunityIds
                  //       ? []
                  //       : [values.opportunityIds],
                  //   accountIds:
                  //     defaultAccounts === values.association.accountIds
                  //       ? []
                  //       : [values.association.accountIds],
                  //   ownerIds:
                  //     userId === values.association.ownerIds
                  //       ? []
                  //       : [values.association.ownerIds],
                  // },
                  //   startDate: dayjs(values.startDate).toISOString(),
                  //   endDate: dayjs(values.endDate).toISOString(),
                  //   startTime: 0,
                  // endTime: 0,
                  startDate: `${newStartDate}T${newStartTime}`,
                  endDate: `${newEndDate}T${newEndTime}`,
                  startTime: 0,
                  endTime: 0,
                },
                this.handleCallback
              )
              : addTask(
                {
                  ...values,
                  taskStatus: this.state.active,
                  taskType: "",
                  priority: this.state.priority,
                  ownerIds: userId === userId ? [userId] : [],

                  startDate: `${newStartDate}T${newStartTime}`,
                  endDate: `${newEndDate}T${newEndTime}`,
                  startTime: 0,
                  endTime: 0,
                },
                this.handleCallback
              );
            !isEditing && resetForm();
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
            <Form className="rdm-polished-form">
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div
                  style={{
                    height: "100%",
                    width: "45%",
                  }}
                >
                  <div
                    style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between" }}
                  >
                    <div style={{ width: "100%" }}>
                      <Spacer style={{ marginTop: "1.25em" }} />
                      <Field
                        isRequired
                        name="taskName"
                        //label={tNow("Naam")}
                        label={
                          <FormattedMessage
                            id="app.name"
                            defaultMessage="Name"
                          />
                        }
                        component={InputComponent}
                        isColumn
                        width={"100%"}
                        inlineLabel
                      />
                    </div>

                    <div style={{ width: "100%" }}>
                      <Spacer style={{ marginTop: "1.25em" }} />
                      <StyledLabel>
                        <FormattedMessage
                          id="app.status"
                          defaultMessage="Status"
                        />
                        {/* Status */}
                      </StyledLabel>

                      <div style={{ width: "100%" }}>
                        <Radio.Group
                          aria-label={tNow("Status")}
                          optionType="button"
                          buttonStyle="solid"
                          value={this.state.active}
                          onChange={(event) => this.glassButtoClick(event.target.value)}
                          options={[
                            { value: "To Start", label: <FormattedMessage id="app.tostart" defaultMessage="To Start" /> },
                            { value: "In Progress", label: <FormattedMessage id="app.inprogress" defaultMessage="In Progress" /> },
                            { value: "Completed", label: <FormattedMessage id="app.completed" defaultMessage="Completed" /> },
                          ]}
                        />
                      </div>
                    </div>
                  </div>
                  <Spacer style={{ marginTop: "1.25em" }} />
                  <FlexContainer
                    justifyContent="space-between"
                    flexWrap="wrap"
                    style={{ width: "100%" }}
                  >
                    <div style={{ width: "100%" }}>
                      <FlexContainer
                        justifyContent="spcae-between"
                        style={{ width: "100%" }}
                      >
                        <div style={{ width: "100%" }}>
                          <StyledLabel>
                            {/* Priority */}

                            <FormattedMessage
                              id="app.priority"
                              defaultMessage="Priority"
                            />
                          </StyledLabel>

                          <Radio.Group
                            aria-label={tNow("Prioriteit")}
                            optionType="button"
                            buttonStyle="solid"
                            value={this.state.priority}
                            onChange={(event) => this.handleButtonClick(event.target.value)}
                            options={[
                              { value: "High", label: <FormattedMessage id="app.high" defaultMessage="High" /> },
                              { value: "Medium", label: <FormattedMessage id="app.medium" defaultMessage="Medium" /> },
                              { value: "Low", label: <FormattedMessage id="app.low" defaultMessage="Low" /> },
                            ]}
                          />
                        </div>
                      </FlexContainer>
                    </div>

                    <div style={{ width: "100%" }}>
                      <FlexContainer
                        justifyContent="space-between"
                        style={{ width: "100%" }}
                      >
                        <div style={{ width: "100%" }}>
                          <StyledLabel>
                            Type
                            {/* <FormattedMessage id="app.type" defaultMessage="Type" /> */}
                          </StyledLabel>
                          <Field
                            isRequired
                            name="taskTypeId"
                            // label={tNow("Type")}
                            isColumnWithoutNoCreate
                            // marginTop={"4px"}
                            component={SearchSelect}
                            selectType="taskType"
                            isColumn
                            inlineLabel
                          />
                          {/*
                          <FlexContainer
                            justifyContent="space-between"
                            style={{ width: "100%" }}
                          >
                            {/* <Tooltip //title={tNow("E-mail")}
                              title={
                                <FormattedMessage id="app.email" defaultMessage="Email" />
                              }
                            >
                              <div
                                onClick={() => this.handleTypeChange("Email")}
                                style={{
                                  fontSize: "1.25em",
                                  cursor: "pointer",
                                  color:
                                    this.state.selectedType === "Email"
                                      ? "Orange"
                                      : null,
                                }}
                              >
                                <Icon type="mail"></Icon>
                              </div>
                            </Tooltip>

                            <Tooltip //title={tNow("LinkedIn-post")}
                              title={
                                <FormattedMessage id="app." defaultMessage="" />
                              }
                            >
                              <div
                                onClick={() =>
                                  this.handleTypeChange("LinkedIn post")
                                }
                                style={{
                                  fontSize: "1.25em",
                                  cursor: "pointer",
                                  color:
                                    this.state.selectedType === "LinkedIn post"
                                      ? "Orange"
                                      : null,
                                }}
                              >
                                <Icon type="linkedin"></Icon>
                              </div>
                            </Tooltip>

                            <Tooltip //title={tNow("Ticket")}
                              title={
                                <FormattedMessage id="app." defaultMessage="" />
                              }
                            >
                              <div
                                onClick={() => this.handleTypeChange("Ticket")}
                                style={{
                                  fontSize: "1.25em",
                                  cursor: "pointer",
                                  color:
                                    this.state.selectedType === "Ticket"
                                      ? "Orange"
                                      : null,
                                }}
                              >
                                <Icon type="idcard"></Icon>
                              </div>
                            </Tooltip>

                            <Tooltip //title={tNow("Documentatie")}
                              title={
                                <FormattedMessage id="app." defaultMessage="" />
                              }
                            >
                              <div
                                onClick={() =>
                                  this.handleTypeChange("Documentation")
                                }
                                style={{
                                  fontSize: "1.25em",
                                  cursor: "pointer",
                                  color:
                                    this.state.selectedType === "Documentation"
                                      ? "Orange"
                                      : null,
                                }}
                              >
                                <Icon type="file"></Icon>
                              </div>
                            </Tooltip>

                            <Tooltip //title={tNow("Onderzoek")}
                              title={
                                <FormattedMessage id="app." defaultMessage="" />
                              }
                            >
                              <div
                                onClick={() =>
                                  this.handleTypeChange("Research")
                                }
                                style={{
                                  fontSize: "1.25em",
                                  cursor: "pointer",
                                  color:
                                    this.state.selectedType === "Research"
                                      ? "Orange"
                                      : null,
                                }}
                              >
                                <Icon type="file-search"></Icon>
                              </div>
                            </Tooltip>

                            <Tooltip //title={tNow("Samenwerken")}
                              title={
                                <FormattedMessage id="app.collaborate" defaultMessage="Collaborate" />
                              }
                            >
                              <div
                                onClick={() =>
                                  this.handleTypeChange("Collaborate")
                                }
                                style={{
                                  fontSize: "1.25em",
                                  cursor: "pointer",
                                  color:
                                    this.state.selectedType === "Collaborate"
                                      ? "Orange"
                                      : null,
                                }}
                              >
                                <Icon type="wechat"></Icon>
                              </div>
                            </Tooltip>

                            <Tooltip //title={tNow("Overig")}
                              title={
                                <FormattedMessage id="app." defaultMessage="" />
                              }
                            >
                              <div
                                onClick={() => this.handleTypeChange("Other")}
                                style={{
                                  fontSize: "1.25em",
                                  cursor: "pointer",
                                  color:
                                    this.state.selectedType === "Other"
                                      ? "Orange"
                                      : null,
                                }}
                              >
                                <Icon type="more"></Icon>
                              </div>
                              </Tooltip>

                          </FlexContainer> */}
                        </div>
                      </FlexContainer>
                    </div>
                  </FlexContainer>

                  {/* <div style={{ width: "50%" }}>
                      <Field
                        name="taskType"
                        label={tNow("Type")}
                        isColumn
                        component={SelectComponent}
                        options={[
                          "Email",
                          "LinkedIn post",
                          "Documentation",
                          "Research",
                          "Collaborate",
                          "Others",
                        ]}
                        inlineLabel
                        style={{ flexBasis: "80%", marginTop: "0.25em" }}
                        // defaultValue='low'
                      />
                    </div>
                  </FlexContainer> */}

                  <Spacer style={{ marginTop: "1.25em" }} />
                  <FlexContainer justifyContent="space-between">
                    {/* <div style={{ width: "47%" }}>
                      <Field
                        isRequired
                        name="startDate"
                        // label={tNow("Start")}
                        label={
                          <FormattedMessage
                            id="app.startDate"
                            defaultMessage="Start"
                          />
                        }
                        component={DatePicker}
                        // width="100%"
                        value={values.startDate}
                        isColumn
                        inlineLabel
                        style={{
                          flexBasis: "80%",
                          height: "2.0625em",
                          marginTop: "0.25em",
                          width: "100%",
                        }}
                      />

                      <Spacer />
                    </div>

                    <div style={{ width: "47%" }}>
                      <Field
                        isRequired
                        name="endDate"
                        // label={tNow("Einde")}
                        label={
                          <FormattedMessage
                            id="app.endDate"
                            defaultMessage="End"
                          />
                        }
                        isColumn
                        component={DatePicker}
                        value={values.endDate || values.startDate}
                        inlineLabel
                        style={{
                          flexBasis: "80%",
                          height: "2.0625em",
                          marginTop: "0.25em",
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
                    </div> */}
                    <Spacer style={{ marginTop: "1.25em" }} />
                    <FlexContainer justifyContent="space-between"
                    >
                      <div style={{ width: "47%" }}>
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
                      <Spacer />
                      <div style={{ width: "47%" }}>
                        <Field
                          // isRequired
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
                          use12Hours
                          value={values.startTime}
                          inlineLabel
                          style={{
                            width: "100%",
                          }}
                        />
                      </div>
                    </FlexContainer>
                    <Spacer />
                    <FlexContainer justifyContent="space-between">
                      <div style={{ width: "47%" }}>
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
                      <div style={{ width: "47%" }}>
                        <Field
                          // isRequired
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
                          use12Hours
                          value={values.endTime}
                          inlineLabel
                          style={{
                            width: "100%",
                          }}
                        />
                      </div>
                    </FlexContainer>
                  </FlexContainer>
                  <div>
                    <Spacer style={{ marginBottom: "1.125em" }} />
                    {/* <Field
                      isRequired
                      defaultValue={{ label: timeZone, value: userId }}
                      name="timeZone"
                      label={tNow("Tijdzone")}
                      isColumn
                      margintop={"0.25em"}
                      selectType="timeZone"
                      value={values.timeZone}
                      component={SearchSelect}
                      inlineLabel
                      style={{ flexBasis: "80%" }}
                    /> */}

                    {values.startDate && (
                      <>
                        {dayjs(todayDate).isSameOrBefore(
                          dayjs(values.startDate)
                        ) ? (
                          <></>
                        ) : (
                          <>
                            {" "}
                            <span
                            // style={{ marginLeft: 10 }}
                            >
                              <b>{tNow("Deze taak ligt in het verleden.")}</b>
                            </span>
                          </>
                        )}
                      </>
                    )}
                  </div>
                  {/* <div>
                      <Spacer style={{ marginBottom: "2.8125em" }} />

                    </div> */}
                </div>

                <div
                  style={{
                    height: "100%",
                    width: "45%",
                  }}
                >
                  <Spacer style={{ marginTop: "1.25em" }} />
                  <Field
                    name="employeesId"
                    selectType="employee"
                    isColumnWithoutNoCreate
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
                    // defaultValue={{
                    //   label: `${firstName || ""} ${middleName ||
                    //     ""} ${lastName || ""}`,
                    //   value: employeeId,
                    // }}
                    inlineLabel
                  />
                  <Spacer />
                  <Field
                    disabled={true}

                    name="candidateId"
                        selectType="candidateList"
                    //type="text"
                    label={tNow("Talent")}
                    placeholder={tNow("Begin met typen om te zoeken…")}
                    isColumnWithoutNoCreate
                    setClearbitCandidateData={this.props.setClearbitCandidateData}
                    component={SearchSelect}
                    inlineLabel
                    isColumn
                  />

                  <Spacer style={{ marginTop: "1.25em" }} />
                  <Field
                    name="taskDescription"
                    //label={tNow("Notities")}
                    label={
                      <FormattedMessage id="app.notes" defaultMessage="Notes" />
                    }
                    width={"21.875em"}
                    isColumn
                    component={TextareaComponent}
                    inlineLabel
                  />
                  <Spacer style={{ marginTop: "1.25em" }} />
                  <FlexContainer justifyContent="space-between">
                    <div style={{ width: "47%", fontWeight: "bold" }}>
                      <FlexContainer justifyContent="space-between">
                        <div>
                          <StyledLabel>
                            {/* Set Reminder  */}
                            <FormattedMessage
                              id="app.setReminder"
                              defaultMessage="Set Reminder"
                            />
                          </StyledLabel>
                        </div>
                        <div>
                          {/* <FlexContainer justifyContent="space-between"> */}
                          <Switch
                            //style={{ width: "60px" }}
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
              <Spacer style={{ marginTop: "1.25em" }} />
              <FlexContainer justifyContent="flex-end">
                {isEditing && (
                  <>
                    <StyledPopconfirm
                      //title={tNow("Wil je dit verwijderen?")}
                      title={
                        <FormattedMessage
                          id="app.doyouwanttodelete?"
                          defaultMessage="Do you want to delete?"
                        />
                      }
                      onConfirm={() => deleteTask(prefillTask.taskId)}
                    >
                      <Button
                        type="danger"
                        htmlType="submit"
                        loading={deletingTask}
                      >
                        <FormattedMessage
                          id="app.delete"
                          defaultMessage="Delete"
                        />

                        {/* Delete */}
                      </Button>
                    </StyledPopconfirm>
                  </>
                )}
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={isEditing ? updatingTask : addingTask}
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

const mapStateToProps = ({ auth, task, employee, candidate }) => ({
  addingTask: task.addingTask,
  user: auth.userDetails,
  updatingTask: task.updatingTask,
  deletingTask: task.deleteTask,
  // oppoStages: settings.oppoStages,
  employees: employee.employees,
  candidateId: candidate.clearbitCandidate.candidateId,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      addTask,
      handleChooserModal,
      updateTask,
      handleTaskModal,
      deleteTask,
      getEmployeelist,
      // getOppoStages,
      setClearbitCandidateData,
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(TaskForm);

