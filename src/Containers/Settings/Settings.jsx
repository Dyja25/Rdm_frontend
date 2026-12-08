import PageHeader from "../../Components/UI/Patterns/PageHeader";
import { Component } from 'react';
import NotificationSetting from "./Notification/NotificationSetting";
import { tNow } from "../../Language/useT";
class Settings extends Component {
    render() {
        return (
            <section className="rdm-admin-page">
                <PageHeader title={tNow("Instellingen")} subtitle={tNow("Beheer je meldingen in de applicatie en via pushberichten.")} />
                <NotificationSetting />
            </section>
        )
    }
}

export default Settings;
