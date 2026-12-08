import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { Button, message } from "antd";
import { MainWrapper, FlexContainer } from "../../../Components/UI/Layout";
import TextInput from "../../../Components/UI/Elements/TextInput.jsx";
import "../../../Components/UI/Elements/Title.jsx";
import SingleEvent from "./SingleEvent";
import {
  getEvents,
  addEvents,
  // removeEvents,
  updateEvents,
} from "./EventAction";
import "axios";
import "../../../Config/Auth";
import { FormattedMessage } from "react-intl";

import { tNow } from "../../../Language/useT";
class Event extends Component {
  constructor(props) {
    super(props);
    this.state = {
      linkedEvents: [],
      isTextInputOpen: false,
      addingEvent: false,
      eventType: "",
      type:"",
      singleEvent: "",
      editInd:true,
    };
  }
  toggleInput = () =>
    this.setState((prevState) => ({
      isTextInputOpen: !prevState.isTextInputOpen,
    }));
  handleChange = ({ target: { name, value } }) =>
    this.setState({ [name]: value });
  handleAddEvent = () => {
    const { addEvents, events } = this.props;
    const { eventType, addingEvents, isTextInputOpen,editInd } = this.state;
    let event = { eventType,editInd };

    let exist =
    events &&
    events.some((element) => element.eventType == eventType);

    if (exist) {
      message.error(
        "Can't create as another event type exists with same name!"
      );
    } else {
      addEvents(event, () => console.log("add event callback"));
    }

    this.setState({
        eventType: "",
      singleEvent: "",
      isTextInputOpen: false,
      editInd:true,
    });
  };
  // handleDeleteDesignation = (id) => {
  //   this.props.removeDocuments(id);
  //   this.setState({ documentTypeName: "", singleDocument: "" });
  // };
  handleUpdateEvent = (eventType,eventTypeId, editInd,cb) => {
    this.props.updateEvents(eventType,eventTypeId, editInd, cb);
    this.setState({ eventType: "", singleEvent: "",editInd:true });
  };
  // getLinkedDocuments = () => {
  //   axios
  //     .get(`${base_url}/opportunity/source/linkedSources`, {
  //       headers: {
  //         Authorization: "Bearer " + sessionStorage.getItem("token") || "",
  //       },
  //     })
  //     .then((res) => {
  //       console.log(res);
  //       this.setState({ linkedSources: res.data });
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //     });
  // };
  componentDidMount() {
    const { getEvents } = this.props;
    console.log();
    getEvents();
  }
  render() {
    const {
      fetchingEvents,
      fetchingEventsError,
      events,
      addingEvents,
      updatingEvents,
    } = this.props;
    const {
      isTextInputOpen,
      eventType,
      singleEvent,
      linkedEvents,
    } = this.state;
    if (fetchingEvents) return <p>{tNow("Laden…")}</p>;
    if (fetchingEventsError) return <p>{tNow("Fout…")}</p>;
    return (
      <>
        <FlexContainer flexWrap="nowrap">
          <MainWrapper
            style={{
              flexBasis: "100%",
              // height: "30.625em",
              overflow: "auto",
              color: "#FFFAFA",
            }}
          >
            <FlexContainer flexDirection="column">
              {/* <Title style={{ padding: 8 }}>{tNow("Functietitel")}</Title> */}
              <MainWrapper style={{ height: "38em", marginTop: "0.625em" }}>
                {events.length &&
                  events.map((event, i) => (
                    <SingleEvent
                      key={i}
                      value={singleEvent}
                      name="singleEvent"
                      event={event}
                      linkedEvents={linkedEvents}
                      updatingEvents={updatingEvents}
                      handleChange={this.handleChange}
                      handleUpdateEvent={this.handleUpdateEvent}
                      // handleDeleteEvent={this.handleDeleteEvent}
                    />
                  ))}
              </MainWrapper>
            </FlexContainer>
            {isTextInputOpen ? (
              <FlexContainer
                alignItems="center"
                style={{ marginLeft: "0.3125em", marginTop: "0.3125em" }}
              >
                <br />
                <br />
                <TextInput
                  placeholder={tNow("Type toevoegen")}
                  name="eventType"
                  value={eventType}
                  onChange={this.handleChange}
                  width="61%"
                  style={{ marginRight: "0.125em" }}
                />
                &nbsp;
                <Button
                  type="primary"
                  htmlType="submit"
                  disabled={!eventType}
                  Loading={addingEvents}
                  onClick={this.handleAddEvent}
                  style={{ marginRight: "0.125em" }}
                >
                 <FormattedMessage
                                                         id="app.save"
                                                         defaultMessage="Save"
                                                       />
                </Button>
                &nbsp;
                <Button type="primary" ghost onClick={this.toggleInput}>
                    <FormattedMessage
                                                          id="app.cancel"
                                                          defaultMessage="Cancel"
                                                        />
                </Button>
              </FlexContainer>
            ) : (
              <>
                <br />
                <FlexContainer justifyContent="flex-end">
                  <Button
                    type="primary"
                    ghost
                    htmlType="button"
                    Loading={addingEvents}
                    onClick={this.toggleInput}
                  >
                   <FormattedMessage
                      id="app.addtype"
                      defaultMessage="Add Type"
                    />
                  </Button>
                </FlexContainer>
              </>
            )}
          </MainWrapper>
          {/* <MainWrapper>
            <div className="rdm-help-card">
              <p className="rdm-help-note">
                Beheer hier de waarden van deze lijst. Ze verschijnen als keuzes in formulieren
                binnen de organisatie. Een waarde die al in gebruik is, kan mogelijk niet worden verwijderd.
              </p>
            </div>
          </MainWrapper> */}
        </FlexContainer>
      </>
    );
  }
}

const mapStateToProps = ({ events }) => ({
  addingEvents: events.addingEvents,
  addingEventsError: events.addingEventsError,
  events: events.events,

  // removingEvents: event.removingEvents,
  // removingEventsError: event.removingEventsError,
     updatingEvents: events.updatingEvents,
     updatingEventsError: events.updatingEventsError,
  fetchingEvents: events.fetchingEvents,
  fetchingEventsError: events.fetchingEventsError,
});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      getEvents,
      addEvents,
      // removeEvents,
       updateEvents,
    },
    dispatch
  );
export default connect(mapStateToProps, mapDispatchToProps)(Event);
