import { Component } from 'react';
import PropTypes from "prop-types";
import { Switch } from "antd";

// These preferences are not connected to the backend yet, so the switch is read-only
// unless a caller passes an onChange handler.
class NotificationRow extends Component {
    render() {
        const { label, enabled, onChange } = this.props;
        return (
            <div className="rdm-setting-row">
                <span className="rdm-setting-row-label">{label || ''}</span>
                <Switch
                    checked={enabled || false}
                    onChange={onChange}
                    disabled={!onChange}
                    checkedChildren="Aan"
                    unCheckedChildren="Uit"
                />
            </div>
        );
    }
}
NotificationRow.propTypes = {
    label: PropTypes.node,
    enabled: PropTypes.bool,
    onChange: PropTypes.func,
}
export default NotificationRow;
