import { Component } from 'react';
import 'axios';
import "../../../../Config/Auth";
import BussinessCard from "../../../../Components/UI/Elements/BussinessCard.jsx";

class SingleVoIP extends Component {
    render() {
        const user = this.props.voip || this.props.VoIP || {};
        const sid = typeof user === "string" ? user : user.sid || user.voipId || "VoIP";


        return (
            // <>
            <BussinessCard
                //imageId={}
                primaryTitle={sid}
                // secondaryTitle={}
                hideSecondaryAvatar
                // subtitle1={}
                subtitle1Icon={'trophy'}
            // subtitle2={user.phoneNo || ' n/a'}
            handlePreview={() => this.props.handleTeamDrawer?.(user, true)}
            // handleClick={() => history.push(`team/${user.userId}`)}
            />
            // </>
        )
    }
}
export default (SingleVoIP);
