import 'react';
import { Alert, Tabs } from 'antd';
import InAppNotificationSetting from "./Child/InAppNotificationSetting";
import PushNotificationSetting from "./Child/PushNotificationSetting";

import { tNow } from "../../../Language/useT";
const items = [
    { key: 'in-app', label: 'In de applicatie', children: <InAppNotificationSetting /> },
    { key: 'push', label: 'Pushberichten', children: <PushNotificationSetting /> },
];

export default function NotificationTab() {
    return (
        <div className="rdm-panel">
            <div className="rdm-panel-header">
                <div>
                    <h2>{tNow("Meldingen")}</h2>
                    <p>{tNow("Overzicht van de standaardmeldingen per kanaal.")}</p>
                </div>
            </div>
            <Alert
                className="rdm-panel-alert"
                type="info"
                showIcon
                message={tNow("Alleen-lezen")}
                description={tNow("Deze meldingsvoorkeuren zijn nog niet aan de server gekoppeld. Wijzigen is daarom uitgeschakeld.")}
            />
            <Tabs items={items} />
        </div>
    );
}
