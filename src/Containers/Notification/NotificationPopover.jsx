import { Component } from "react";
import { connect } from "react-redux";
import { Badge, Tooltip, Popover, Button } from "antd";
// import { StyledPopover } from "../../Components/UI/Antd";
import NotificationTab from "./NotificationTab";
import NotificationsIcon from '@mui/icons-material/Notifications';
import { FormattedMessage } from "react-intl";


class NotificationPopover extends Component {
  constructor(props) {
    super(props);

    this.state = {
      visible: false
    };
    this.handleVisibleChange = this.handleVisibleChange.bind(this);
  }

  handleVisibleChange = visible => {
    this.setState({ visible });
  };
  render() {
    return (
      <Tooltip title={<FormattedMessage
                        id="app.notifications"
                        defaultMessage="Notifications"
                      />}>
        <Popover
          overlayClassName="rdm-notification-popover"
          title="Meldingen"
          content={
            <div>
              <NotificationTab />
            </div>
          }
          trigger="click"
          placement="bottomRight"
          open={this.state.visible}
          onOpenChange={this.handleVisibleChange}
        >
          <Button type="text" className="rdm-notification-button" aria-label="Meldingen" aria-expanded={this.state.visible}>
          <Badge
            count={this.props.notificationCount}
            style={{ fontSize: 8, boxSizing: 8 }}
          >
         <NotificationsIcon/>
          </Badge>
          </Button>
        </Popover>
      </Tooltip>
    );
  }
}
const mapStateToProps = ({ notification }) => ({
  notificationCount:
    notification.presentNotifications &&
    notification.presentNotifications.filter(item => !item.notificationReadInd).length
});

export default connect(mapStateToProps)(NotificationPopover);
