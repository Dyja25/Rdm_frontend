import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { Alert, List, Spin, Button } from "antd";
import dayjs from "dayjs";
import { getPastNotifications, updateNotifcation } from "../NotificationAction";

import { tNow } from "../../../Language/useT";
class PastNotification extends Component {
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
        itemsToShow: this.props.pastNotifications.length,
        expanded: true
      })
      : this.setState({ itemsToShow: 6, expanded: false });
  };
  loadNotifications = () => {
    const { user, getPastNotifications } = this.props;
    if (user?.userId && !document.hidden) getPastNotifications(user.userId);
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
    console.log(this.props.pastNotifications);

    return (
      <div>
        {this.props.fetchingPastNotificationsError && <Alert type="error" showIcon message={tNow("Meldingen konden niet worden geladen.")} action={<Button onClick={this.loadNotifications}>{tNow("Opnieuw proberen")}</Button>} />}
        {this.props.updatingNotificationError && <Alert type="error" showIcon message={tNow("De melding kon niet worden bijgewerkt.")} />}
        {this.props.fetchingPastNotifications ? (
          <div style={{ textAlign: "center" }}>
            <Spin />
          </div>
        ) : (
            <List
              style={{
                height: 400,
                overflow: "auto",
                border: "none"
                //   backgroundColor: this.state.color
              }}
              size="small"
              bordered
              dataSource={this.props.pastNotifications.slice(
                0,
                this.state.itemsToShow
              )}
              renderItem={item => (
                <List.Item
                  key={item.notificationId}
                  style={{
                    backgroundColor:
                      item.notificationReadInd === true ? "white" : "#40A9FF",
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
                </List.Item>
              )}
            />
          )}
        {this.props.pastNotifications &&
          this.props.pastNotifications.length > this.state.itemsToShow && (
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
  fetchingPastNotifications: notification.fetchingPastNotifications,
  fetchingPastNotificationsError: notification.fetchingPastNotificationsError,
  updatingNotificationError: notification.updatingNotificationError,
  pastNotifications: notification.pastNotifications
});
const mapDispatchToProps = dispatch =>
  bindActionCreators(
    {
      getPastNotifications,
      updateNotifcation
    },
    dispatch
  );
export default connect(
  mapStateToProps,
  mapDispatchToProps
)(PastNotification);
