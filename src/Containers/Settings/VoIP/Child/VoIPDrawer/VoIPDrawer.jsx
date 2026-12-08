import { Component } from 'react';
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import VoIPJumpStart from './VoIPJumpStart';
import { StyledDrawer } from "../../../../Components/UI/Antd";
import HeaderText from "../../../../Components/UI/Elements/HeaderText.jsx";
import { handleVoIPDrawer } from "../../VoIPAction";

class VoIPDrawer extends Component {
    render() {
        const { VoIPDrawerVisible } = this.props;
        const { firstName, middleName, lastName } = this.props.VoIPDrawerProps || {};
        return (
            <div>
                <StyledDrawer
                    title={<HeaderText fontSize={'1.375em'}>{`${firstName || ''} ${middleName || ''} ${lastName || ''} `}</HeaderText>}
                    destroyOnClose
                    placement="right"
                    closable
                    width={400}
                    onClose={() => this.props.handleVoIPDrawer(this.props.VoIPDrawerProps, false)}
                    visible={VoIPDrawerVisible}
                >
                    <VoIPJumpStart VoIP={this.props.VoIPDrawerProps} />
                </StyledDrawer>
            </div>
        )
    }
}

const mapStateToProps = ({ voip }) => ({
    VoIPDrawerVisible: voip.VoIPDrawerVisible,
    VoIPDrawerProps: voip.VoIPDrawerProps,
    fetchingVoIPListByUserId: voip.fetchingVoIPListByUserId,
    VoIPListByUserId: voip.VoIPListByUserId,
    fetchingVoIPListByUserIdError: voip.fetchingVoIPListByUserIdError,

})
const mapDispatchToProps = dispatch => bindActionCreators({ handleVoIPDrawer }, dispatch)
export default connect(mapStateToProps, mapDispatchToProps)(VoIPDrawer);
