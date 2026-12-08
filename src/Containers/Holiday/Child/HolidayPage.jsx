import PageHeader from "../../../Components/UI/Patterns/PageHeader";
import React, { lazy } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { addHoliday, getHoliday, updateHoliday,deleteHoliday } from "../HolidayAction";
import { FormattedMessage } from "react-intl";
import { Button, message, DatePicker, Switch } from "antd";
import { StyledTabs } from "../../../Components/UI/Antd";
import "../../../Components/UI/Antd";
import { FlexContainer } from "../../../Components/UI/Layout";
import TextInput from "../../../Components/UI/Elements/TextInput.jsx";
import "../../../Components/UI/Elements/Spacer.jsx";
import dayjs from "dayjs";
import "formik";
import "./SingleHoliday2";
import { tNow } from "../../../Language/useT";
const SingleHoliday=lazy(()=>import("./SingleHoliday"));

const TabPane = StyledTabs.TabPane;

class HolidayPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isTextInputOpen: false,
      holidayName: "",
      holidayType: false,
      date: "",
    };
  }
  componentDidMount() {
    this.props.getHoliday();
  }
  handleChangeHolidayTime = (checked) => {
    this.setState({
      holidayType: checked,
    });
  };
  toggleInput = () =>
    this.setState((prevState) => ({
      isTextInputOpen: !prevState.isTextInputOpen,
    }));
  handleAddProcess = () => {
    const { updateProcessName } = this.props;

    const {
      processName,

      currentProcess,
    } = this.state;
    const Id = currentProcess.processId;
    let process = { processName, processId: Id };
    updateProcessName(process, this.handleCallBack1);
    this.setState({
      isProcessTextInputOpen: false,
    });
  };
  handleCallBack = (status) => {
    if (status === "Success") {
      this.setState({ isTextInputOpen: false, holidayName: '', date: '', holidayType: false });
      this.props.getHoliday();
    } else {
      message.error('De feestdag kon niet worden opgeslagen. Je invoer is behouden.');
    }
  };
  handleAddStage = () => {
    if (this.props.addingHoliday) return;
    if (!this.state.holidayName.trim() || !this.state.date || !dayjs(this.state.date).isValid()) {
      message.error('Vul een naam en een geldige datum voor de feestdag in.');
      return;
    }
    this.props.addHoliday(
      {
        holidayName: this.state.holidayName.trim(),
        date: dayjs(this.state.date).toISOString(),
        holidayType: this.state.holidayType ? "Optional" : "Mandatory",
      },
      this.handleCallBack
    );

  };
  handleCancel = () => {
    console.log("cancel button");
    this.setState((prevState) => ({
      isTextInputOpen: !prevState.isTextInputOpen,
    }));
  };
  handleChange = ({ target: { name, value } }) =>
    this.setState({ [name]: value });
  onChangeDatePicker = (date, dateString) => {
    console.log(date, dateString);
    this.setState({ date: date && dayjs(date).isValid() ? dayjs(date) : null });
  };
  handleUpdateHoliday = (id, holidayName, date, holidayType, cb) => {
    return this.props.updateHoliday(id, holidayName, date, holidayType, cb);
  };
  handleDeleteHoliday = (id) => {
    this.props.deleteHoliday(id);
    this.setState({ holidayType: "", singleHoliday: "" });
};
  render() {
    const { isTextInputOpen } = this.state;
    const {
      userType,

    } = this.props;
    console.log(this.state.holidayName);
    return (
      <section className="rdm-holiday-page">
        <PageHeader title={tNow("Feestdagen")} subtitle={tNow("Beheer verplichte en optionele feestdagen voor de organisatie.")} />
        <div className="rdm-holiday-card">
              <div className="rdm-holiday-card-header">
                <strong>{tNow("Feestdagenlijst")}</strong>
                <span>{this.props.holidays.length} geregistreerd</span>
              </div>
              {/* <div
                style={{
                  marginLeft:"326px"
                }}>
                {tNow("Verplicht")}
              </div> */}

              {/* <FlexContainer
                justifyContent="space-between"
                style={{ fontSize: "1.2em", fontWeight: "bold" }}
              >
                <div style={{ marginLeft: "1.4375em" }}>{tNow("Naam")}</div>
                <div style={{ marginLeft: "5.375em" }}>{tNow("Datum")}</div>
                <div style={{ marginRight: "8.4375em" }}>{tNow("Type")}</div>
              </FlexContainer> */}



              {/* {this.props.role === "ADMIN" && (
                <div>
                {this.props.holidays.map((item, i) => (
                  <SingleHoliday
                    holidays={item}
                    newHolidayName="holidayName"
                    handleUpdateHoliday={this.handleUpdateHoliday}
                  />
                ))}
                </div>
              )}


              {this.props.role !== "ADMIN" && (
                <div>
                {this.props.holidays.map((item, i) => (
                  <SingleHoliday2
                    holidays={item}
                    newHolidayName="holidayName"
                    handleUpdateHoliday={this.handleUpdateHoliday}
                  />
                ))}
                </div>
              )} */}
              <div className="rdm-holiday-list">
                {this.props.holidays.map((item, i) => (
                  <SingleHoliday key={item.holidayId || i}
                    holidays={item}
                    newHolidayName="holidayName"
                    handleUpdateHoliday={this.handleUpdateHoliday}
                    handleDeleteHoliday={this.handleDeleteHoliday}
                  />
                ))}
              </div>

              {isTextInputOpen ? (
                <FlexContainer className="rdm-holiday-form" alignItems="left" style={{ marginTop: "2%" }}>
                  <br />
                  <TextInput
                    aria-label={tNow("Naam feestdag")}
                    placeholder={tNow("Naam feestdag")}
                    name="holidayName"
                    value={this.state.holidayName}
                    onChange={this.handleChange}
                    width={"20%"}
                  />
                  &nbsp;
                  <DatePicker aria-label={tNow("Datum feestdag")} value={this.state.date ? dayjs(this.state.date) : null} onChange={this.onChangeDatePicker} />
                  &nbsp;
                  <Switch
                    aria-label={tNow("Optionele feestdag")}
                    style={{ width: "6.25em", marginLeft: "0.625em" }}
                    onChange={this.handleChangeHolidayTime}
                    checked={this.state.holidayType}
                    checkedChildren="Optional"
                    unCheckedChildren="Mandatory"
                  />
                  <br />
                  <FlexContainer justifyContent="flex-end" marginTop="0.625em">
                    <Button
                      type="primary"
                      htmlType="submit"
                      loading={this.props.addingHoliday}
                      disabled={this.props.addingHoliday}
                      onClick={this.handleAddStage}
                    >
                      {/* Save */}
                      <FormattedMessage
                    id="app.save"
                    defaultMessage="Save"
                   />
                    </Button>
                    &nbsp;
                    <Button type="primary" ghost disabled={this.props.addingHoliday} onClick={this.handleCancel}>
                      {/* Cancel */}
                      <FormattedMessage
                 id="app.cancel"
                 defaultMessage="Cancel"
                />
                    </Button>
                  </FlexContainer>
                </FlexContainer>
              ) : (
                  <FlexContainer className="rdm-holiday-add" style={{ float: "right" }} alignItems="flex-end">
                    {this.props.role === "ADMIN" && (
                      <div style={{ marginTop: "0.3125em" }}>
                        <Button
                          style={{
                            border: "0.0625em solid #1890ff",
                            color: "#1890ff",
                          }}
                          htmlType="submit"
                          onClick={this.toggleInput}
                        >
                          {/* Add Holiday */}
                             <FormattedMessage id="app.addholiday" defaultMessage="Add Holiday"/>
                    </Button>
                    &nbsp;
                      </div>
                    )}
                  </FlexContainer>
                )}
        </div>
      </section>
    );
  }
}
const mapStateToProps = ({ holiday, auth }) => ({
  holidays: holiday.holidays,
  addingHoliday: holiday.addingHoliday,
  userType: auth.userDetails,
  deleteHoliday:holiday.deleteHoliday,
  deleteHolidayError:holiday.deleteHolidayError,
  role: auth.userDetails.role,

});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators({ addHoliday, getHoliday, updateHoliday,  deleteHoliday }, dispatch);
export default connect(mapStateToProps, mapDispatchToProps)(HolidayPage);
