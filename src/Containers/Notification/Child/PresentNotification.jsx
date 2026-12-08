import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import dayjs from "dayjs";
import {
  getPresentNotifications,
  updateNotifcation
} from "../NotificationAction";
import { Alert, List, Button, Spin } from "antd";

import { tNow } from "../../../Language/useT";
class PresentNotification extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isViewAll: false,
      itemsToShow: 6,
      expanded: false
    };
  }
  showMore = () => {
    this.state.itemsToShow === 6
      ? this.setState({
        itemsToShow: this.props.presentNotifications.length,
        expanded: true
      })
      : this.setState({ itemsToShow: 6, expanded: false });
  };
  loadNotifications = () => {
    const { user, getPresentNotifications } = this.props;
    if (user?.userId && !document.hidden) getPresentNotifications(user.userId);
  };
  componentDidMount() {
    this.loadNotifications();
    this.pollTimer = setInterval(this.loadNotifications, 30000);
  }
  componentDidUpdate(previousProps) {
    if (previousProps.user?.userId !== this.props.user?.userId) this.loadNotifications();
  }
  componentWillUnmount() { clearInterval(this.pollTimer); }
  handleClick = item => {
    if (item.notificationId) this.props.updateNotifcation(item.notificationId, item);
  };

  render() {
    return (
      <div>
        {this.props.fetchingPresentNotificationsError && <Alert type="error" showIcon message={tNow("Meldingen konden niet worden geladen.")} action={<Button onClick={this.loadNotifications}>{tNow("Opnieuw proberen")}</Button>} />}
        {this.props.updatingNotificationError && <Alert type="error" showIcon message={tNow("De melding kon niet worden bijgewerkt.")} />}
        {this.props.fetchingPresentNotifications ? (
          <div style={{ textAlign: "center" }}>
            <Spin />
          </div>
        ) : (
            <List
              style={{ height: 400, overflow: "auto" }}
              dataSource={this.props.presentNotifications.slice(
                0,
                this.state.itemsToShow
              )}
              size="small"
              bordered
              renderItem={item => (
                <List.Item
                  key={item.notificationId}
                  style={{
                    backgroundColor:
                      item.notificationReadInd === true ? "White" : "#40A9FF",
                    cursor:
                      item.notificationReadInd === true ? "default" : "pointer"
                  }}
                >
                  <List.Item.Meta
                    // avatar={<Avatar src="https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png" />}
                    title={
                      <h4
                        style={{
                          color:
                            item.notificationReadInd === true ? "grey" : "white"
                        }}
                      >
                        {item.notificationMessage}
                      </h4>
                    }
                    description={
                      <h4
                        style={{
                          color:
                            item.notificationReadInd === true ? "grey" : "white"
                        }}
                      >
                        {dayjs(item.notificationDate).format("LLL")}
                      </h4>
                    }
                    onClick={
                      item.notificationReadInd === false
                        ? () => this.handleClick(item)
                        : null
                    }
                  />
                  {/* <div>{tNow("Inhoud")}</div> */}
                </List.Item>
              )}
            ></List>
          )}
        {this.props.presentNotifications &&
          this.props.presentNotifications.length > this.state.itemsToShow && (
            <Button style={{ marginTop: "1.25em" }} onClick={this.showMore}>
              {this.state.expanded ? (
                <span>{tNow("Minder tonen")}</span>
              ) : (
                  <span>{tNow("Meer tonen")}</span>
                )}
            </Button>
          )}
      </div>
    );
  }
}
const mapStateToProps = ({ auth, notification }) => ({
  user: auth.userDetails,
  fetchingPresentNotifications: notification.fetchingPresentNotifications,
  fetchingPresentNotificationsError: notification.fetchingPresentNotificationsError,
  updatingNotificationError: notification.updatingNotificationError,
  presentNotifications: notification.presentNotifications
});
const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getPresentNotifications,
      updateNotifcation
    },
    dispatch
  );
export default connect(
  mapStateToProps,
  mapDispatchToProps
)(PresentNotification);
