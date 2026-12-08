import { Component, lazy } from 'react';
import "antd";
import "../../../Components/UI/Elements/SubTitle.jsx";
import "../../../Components/UI/Layout";
const NotificationTab = lazy(() => import('./NotificationTab'))

class NotificationSetting extends Component {
    render() {
        return (
            <>
                <NotificationTab />
            </>
        );
    }
}

export default NotificationSetting;
