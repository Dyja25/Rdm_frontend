import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { FormattedMessage } from "react-intl";
import styled from "styled-components";
import { Button, DatePicker, Switch, message } from "antd";
import { FlexContainer } from "../../../Components/UI/Layout";
import TextInput from "../../../Components/UI/Elements/TextInput.jsx";
import Spacer from "../../../Components/UI/Elements/Spacer.jsx";
import "../../../Components/Utils";
import BorderColorIcon from '@mui/icons-material/BorderColor';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import ViewEditCard from "../../../Components/UI/Elements/ViewEditCard";
import { elipsize } from "../../../Helpers/Function/Functions";
import dayjs from "dayjs";
import "yup";

import { tNow } from "../../../Language/useT";
class SingleHoliday extends Component {
  constructor(props) {
    super(props);
    this.formRef = null;
    this.state = {
      color: "red",
      currentStage: "",
      fields: {},
      date: this.props.holidays.date,
      holidayType: this.props.holidays.holidayType === 'Optional',
      saving: false,

    };
  }
  handleChange = ({ target: { name, value } }) => {

    this.setState({
      fields: {
        ...this.state.fields,
        [name]: value,
      },
    });
  };
  onChangeDatePicker = (date, dateString) => {
    console.log(date, dateString);
    this.setState({ date: date && dayjs(date).isValid() ? dayjs(date) : null });
  };

  handleChangeHolidayTime = (checked) => {
    console.log(checked);
    this.setState({
      holidayType: checked,
    });
  };
  saveHoliday = (toggleViewType) => {
    if (this.state.saving) return;
    const name = (this.state.fields.holidayName ?? this.props.holidays.holidayName ?? '').trim();
    if (!name || !this.state.date || !dayjs(this.state.date).isValid()) {
      message.error('Vul een naam en een geldige datum in.');
      return;
    }
    this.setState({ saving: true });
    this.props.handleUpdateHoliday(this.props.holidays.holidayId, name, dayjs(this.state.date).toISOString(), this.state.holidayType ? 'Optional' : 'Mandatory', status => {
      this.setState({ saving: false });
      if (status === 'success') toggleViewType();
      else message.error('Opslaan mislukt. Je invoer is behouden.');
    });
  };
  render() {
    console.log(this.state.fields);
    const { holidays } = this.props;
    console.log(holidays);

    const {
      holidays: { holidayName, date, holidayType, holidayId,handleDeleteHoliday },
    } = this.props;

    return (
      <StageWrapper className="rdm-holiday-row">
        <ViewEditCard>
          {({ viewType }, toggleViewType) =>
            viewType === "view" ? (
              <FlexContainer
                className="rdm-holiday-row-content"
                justifyContent="center"
                alignItems="center"
              // onClick={() => handleStageClick(stageId, stageName)}
              // style={{
              //   backgroundColor:
              // stageId === currentStage && "rgb(161, 185, 185)",
              // }}
              >
                <StageName
                  className="rdm-holiday-name"
                  style={{
                    flexBasis: "41%",
                    textAlign: "left",
                    color: holidayType === "Optional" ? "orange" : "tomato",
                    fontWeight: "normal",
                  }}
                >
                  {holidayName}
                </StageName>
                <StageValue
                  className="rdm-holiday-date"
                  style={{
                    flexBasis: "18%",
                    textAlign: "left",
                    color: holidayType === "Optional" ? "orange" : "tomato",
                    fontWeight: "normal",
                    marginRight: "8%",
                  }}
                >
                  {`${dayjs(date).format("DD MMM YYYY")}`}
                </StageValue>
                <StageValue
                  className="rdm-holiday-type"
                  style={{
                    flexBasis: "27%",
                    textAlign: "left",
                    color: holidayType === "Optional" ? "Green" : "tomato",
                    fontWeight: "normal",
                  }}
                >
                  {holidayType === "Optional" ? "Optioneel" : "Verplicht"}
                </StageValue>
                {this.props.role === "ADMIN" && (
                  <div style={{}}>

                     <BorderColorIcon
              type="edit"
              style={{ cursor: "pointer" }}
              onClick={toggleViewType}
            />
                  </div>)}
                  &nbsp; &nbsp;
                  {this.props.role === "ADMIN" && (
                  <div style={{}}>
                    <DeleteOutlineIcon
                      type="delete"
                      //  onClick={() => this.props.handleDeleteHoliday(holidayId)}
                      // handleIconClick={item.holidayId}
                      onClick={() => this.props.handleDeleteHoliday(holidayId)}
                      size="0.75em"
                    />
                  </div>)}
              </FlexContainer>

            ) : (
                <FlexContainer className="rdm-holiday-row-edit">
                  <TextInput
                    aria-label={tNow("Naam feestdag wijzigen")}
                    name={this.props.newHolidayName}
                    defaultValue={holidayName}
                    onChange={this.handleChange}
                    width={"48%"}
                  />
                &nbsp;
                  <DatePicker
                    aria-label={tNow("Datum feestdag wijzigen")}
                    value={this.state.date ? dayjs(this.state.date) : null}
                    onChange={this.onChangeDatePicker}
                  />
                &nbsp;
                  <Switch
                    aria-label={tNow("Optionele feestdag wijzigen")}
                    style={{ width: "6.25em", marginLeft: "0.625em" }}
                    onChange={this.handleChangeHolidayTime}
                    checked={this.state.holidayType}
                    checkedChildren="Optional"
                    unCheckedChildren="Mandatory"
                  />
                  {/* <TextInput
                                        name={newProbability}
                                        defaultValue={probability}
                                        // disabled={disabled}
                                        // style={{ cursor: disabled ? "not-allowed" : "pointer" }}
                                        onChange={this.handleChange}

                                        width={"25%"}
                                    /> */}
                &nbsp;
                  {/* <TextInput
                                        name={newDays}
                                        defaultValue={days}


                                        // style={{ cursor: disabled ? "not-allowed" : "pointer" }}
                                        onChange={this.handleChange}
                                        placeholder={tNow("Dagen")}
                                        width={"24%"}
                                    /> */}
                  <Spacer />
                  <Spacer style={{ marginBottom: "0.625em" }} />
                  <FlexContainer
                    justifyContent="flex-end"
                    marginRight="0.3125em"
                    marginTop="0.625em"
                  >
                    <Button
                      type="primary"
                      htmlType="submit"
                      loading={this.state.saving}
                      disabled={this.state.saving}
                      onClick={() => this.saveHoliday(toggleViewType)}
                    >
                      {/* Save */}
                      <FormattedMessage
                 id="app.save"
                 defaultMessage="Save"
                />
                  </Button>
                  &nbsp;
                  <Button type="primary" ghost disabled={this.state.saving} onClick={() => toggleViewType()}>
                      {/* Cancel */}
                      <FormattedMessage
                 id="app.cancel"
                 defaultMessage="Cancel"
                />
                  </Button>
                  </FlexContainer>
                </FlexContainer>
              )
          }
        </ViewEditCard>
      </StageWrapper>
    );
  }
}
const mapStateToProps = ({ auth }) => ({
  role: auth.userDetails.role,

});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators({

  }, dispatch);
export default connect(mapStateToProps, mapDispatchToProps)(SingleHoliday);

const StageWrapper = styled.div`
  width: 100%;
  height: auto;
  cursor: pointer;
`;
const StageName = styled.h3`
  color: ${(props) => props.theme.color || "teal"};
  font-weight: 400;
  // margin-bottom: 0;
  margin: 0;
`;
const StageValue = styled.h3`
  color: ${(props) => props.theme.color || "teal"};
  font-size: 1 rem;
  font-weight: 400;
  margin: 0;
`;
