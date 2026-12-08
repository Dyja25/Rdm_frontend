import { leaveSchema } from '../../leaveValidation';
import { Component } from "react";
import { FormattedMessage } from "react-intl";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { Button } from "antd";
import { Formik, Form, Field } from "formik";
import "yup";
import dayjs from "dayjs";
import Spacer from "../../../../Components/UI/Elements/Spacer.jsx";
import { TextareaComponent } from "../../../../Components/Forms/Formik/TextareaComponent";
// import SearchSelect from "../../../../Components/Forms/Formik/SearchSelect";
import { InputComponent } from "../../../../Components/Forms/Formik/InputComponent";
// import AddressFieldArray from "../../../../Components/Forms/Formik/AddressFieldArray";
// import { SelectComponent } from "../../../../Components/Forms/Formik/SelectComponent";
import { DatePicker } from "../../../../Components/Forms/Formik/DatePicker";
// import { TimePicker } from "../../../../Components/Forms/Formik/TimePicker";
// import {
//     addEvent,
//     deleteEvent,
//     updateEvent,
//     handleEventModal,
// } from "../../EventAction";
import { handleChooserModal } from "../../../Planner/PlannerAction";
import { FlexContainer } from "../../../../Components/UI/Layout";
import { addLeaves, handleLeavesModal } from "../../LeavesAction";
import { tNow } from "../../../../Language/useT";
// import { TextareaComponent } from "../../../../Components/Forms/Formik/TextareaComponent";
// import { StyledPopconfirm } from "../../../../Components/UI/Antd";
/**
 * yup validation scheme for creating a opportunity
 */


class LeaveForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Account: false,
      Holiday: false,
      Travel: false,
      Project: false,
    };
  }
  handleProject = (checked) => {
    this.setState({ Project: checked });
  };
  handleAccount = (checked) => {
    this.setState({ Account: checked });
  };
  handleHoliday = (checked) => {
    this.setState({ Holiday: checked });
  };
  handleTravel = (checked) => {
    this.setState({ Travel: checked });
  };
  handleCallback = () => {
    const { handleChooserModal, handleEventModal, callback } = this.props;
    handleChooserModal(false);
    handleEventModal(false);
    callback && callback();
  };
  render() {
    const { prefillLeave, startDate, endDate, isEditing, addingLeaves } = this.props;

    return (
      <>
        <Formik
          // enableReinitialize
          initialValues={
            isEditing
              ? prefillLeave
              : {
                startDate: startDate || dayjs(),

                endDate: endDate || dayjs(),

                employeeId: this.props.userId,

                reason: "",
                coverDetails: "",
              }
          }
          validationSchema={leaveSchema}
          onSubmit={(values, { resetForm }) => {
            return this.props.addLeaves(
              {
                ...values,
                startDate: dayjs(values.startDate).toISOString(),
                endDate: dayjs(values.endDate).toISOString(),
              },
              (result) => {
                if (result === "Success") {
                  resetForm();
                  this.props.handleLeavesModal(false);
                }
              }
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
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div
                  style={{
                    height: "100%",
                    width: "100%",
                  }}
                >
                  {/* <Radio.Group name="radiogroup">
                                            <Radio
                                                value={this.state.Project}
                                                checked={this.state.Project}
                                                onChange={this.handleProject}
                                            >
                                                {tNow("Project")}
                        </Radio>
                                            <Radio
                                                value={this.state.Travel}
                                                checked={this.state.Travel}
                                                onChange={this.handleTravel}
                                            >
                                                {tNow("Reizen")}
                        </Radio>
                                            <Radio
                                                value={this.state.Holiday}
                                                checked={this.state.Holiday}
                                                onChange={this.handleHoliday}
                                            >
                                                {tNow("Vakantie")}
                        </Radio>
                                            <Radio
                                                value={this.state.Account}
                                                checked={this.state.Account}
                                                onChange={this.handleAccount}
                                            >
                                                {tNow("Account")}
                        </Radio>
                                        </Radio.Group> */}

                  <Spacer />
                  <FlexContainer
                    justifyContent="space-between"
                    style={{ width: "100%" }}
                  >
                    <div style={{ width: "47%" }}>
                      <Field
                        isRequired
                        name="startDate"

                        // label={tNow("Startdatum")}
                        label={<FormattedMessage
                          id="app.startdate"
                          defaultMessage="Start Date"
                        />}
                        component={DatePicker}
                        // width="100%"
                        value={values.startDate}
                        isColumn
                        inlineLabel
                        style={{
                          width: "100%",
                        }}
                      />

                      <Spacer />
                    </div>

                    <div style={{ width: "47%" }}>
                      <Field
                        isRequired
                        name="endDate"
                        // label={tNow("Einddatum")}

                        label={<FormattedMessage
                          id="app.enddate"
                          defaultMessage="End Date"
                        />}
                        isColumn
                        component={DatePicker}
                        value={values.endDate || values.startDate}
                        inlineLabel
                        style={{
                          width: "100%",
                        }}
                        disabledDate={(currentDate) => {
                          if (values.startDate) {
                            if (
                              dayjs(currentDate).isBefore(
                                dayjs(values.startDate), 'day'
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
                  </FlexContainer>
                  <Spacer />

                  <Field
                    name="coverDetails"
                    //label={tNow("Vervanger")}
                    label={<FormattedMessage
                      id="app.cover"
                      defaultMessage="Cover"
                    />}
                    width={"100%"}
                    component={InputComponent}
                    inlineLabel
                  />
                  <Spacer />
                  <Field
                    isRequired
                    name="reason"
                    //  / label={tNow("Reden")}
                    label={<FormattedMessage
                      id="app.reason"
                      defaultMessage="Reason"
                    />}
                    width={"100%"}
                    component={TextareaComponent}
                    inlineLabel
                  />

                  <Spacer />
                </div>
              </div>
              <Spacer />
              <FlexContainer justifyContent="flex-end">
                &nbsp;
                <Button htmlType="submit" type="primary"
                  loading={addingLeaves || isSubmitting}>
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

const mapStateToProps = ({ auth, leave }) => ({
  addingLeaves: leave.addingLeaves,
  // updatingEvent: event.updatingEvent,
  userId: auth.userDetails.userId,
  // deletingEvent: event.deleteEvent,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      addLeaves,
      handleLeavesModal,
      // deleteEvent,
      // updateEvent,
      handleChooserModal,
      // handleEventModal,
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(LeaveForm);
