import { Component } from "react";
import { Tooltip } from "antd";
// import { elipsize } from "../../../../Helpers/Function/Functions";
import "../../../Components/UI/Elements/Title.jsx";
import SubTitle from "../../../Components/UI/Elements/SubTitle.jsx";
import "../../../Components/UI/Elements/MultiAvatar.jsx";
import "../../../Components/UI/Elements/StyledLabel.jsx";
import { FlexContainer } from "../../../Components/UI/Layout";
import "../../../Components/Utils";
import { tNow } from "../../../Language/useT";
class StatsView extends Component {
    render() {
        const {
            leaveFetching: {
                employeeId,
                employeeName,
                imageId,
                leaveBalance,
                totalAppliedLeaves,
                totalLeaves,
                totalPendingLeaves,
            },
            toggleViewType
        } = this.props;

        return (
            <>
                {/* <FlexContainer justifyContent="flex-end">
                    <ActionIcon
                        tooltipTitle="Edit"
                        iconType="edit"
                        handleIconClick={toggleViewType}
                        size="1em"
                    />
                </FlexContainer> */}
                <ProfileItemRow label={tNow("Maximaal verlof")} value={totalLeaves} />
                <ProfileItemRow label={tNow("Totaal aangevraagd")} value={totalAppliedLeaves} />

                <ProfileItemRow label={tNow("In behandeling")} value={totalPendingLeaves} />
                <ProfileItemRow label={tNow("Verlofsaldo")} value={leaveBalance} />
            </>
        );
    }
}

export default StatsView;

const ProfileItemRow = ({ label, value }) => {
    return (
        <FlexContainer
            alignItems="center"
            flexWrap="nowrap"
            style={{ margin: "0.4rem" }}
            width="2.5em"
        >
            <SubTitle style={{ color: "#444", fontWeight: 600 }}>{label}</SubTitle>
            <SubTitle
                overflow="hidden"
                textOverflow="ellipsis"
                style={{ marginLeft: "0rem" }}
            >
                <Tooltip title={value} placement="topLeft">
                    {/* {elipsize(value, 27)} */}
                    {value}
                </Tooltip>
            </SubTitle>
        </FlexContainer>
    );
};
