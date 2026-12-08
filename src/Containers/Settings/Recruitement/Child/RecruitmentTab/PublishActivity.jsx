import "react";
import { Popconfirm, Button, message } from "antd";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { FlexContainer } from "../../../../../Components/UI/Layout";
import { tNow } from "../../../../../Language/useT";
import {
    LinkProcessPublish
} from "../../../SettingsAction";
function PublishActivity(props){

function onClick() {
    if (!props.recruitmentProcessId) { message.error('Geen workflow geselecteerd.'); return; }
    props.LinkProcessPublish({ recruitmentProcessId: props.recruitmentProcessId });
}

    return (
        <>
            <FlexContainer>
                <Popconfirm
                    title={tNow("Ontvangst bevestigen")}
                    onConfirm={onClick}
                    onCancel={null}
                    okText={tNow("OK")}
                    cancelText={tNow("Annuleren")}
                >
                   <Button
                   style={{marginLeft:"12px"}}
                //    type="primary"
                //    htmlType="submit"
                   loading={props.linkingProcessPublish}

                   >
                               {tNow("Publiceren")}
                             </Button>
                </Popconfirm>
            </FlexContainer>
        </>
    );
}

const mapStateToProps = ({ settings,auth, collection }) => ({
    // fetchingTodayDistributor: collection.fetchingTodayDistributor,
    // userId: auth.userDetails.userId,
    processPublish:settings.processPublish,
    linkingProcessPublish:settings.linkingProcessPublish
});

const mapDispatchToProps = (dispatch) =>
    bindActionCreators(
        {
            LinkProcessPublish
            // linkDistributorPaymentByFinance
        },
        dispatch
    );
export default connect(mapStateToProps, mapDispatchToProps)(PublishActivity);
