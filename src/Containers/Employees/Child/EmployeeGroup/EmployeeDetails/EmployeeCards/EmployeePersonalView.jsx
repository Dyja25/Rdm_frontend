import { Component } from "react";
import { FormattedMessage } from "react-intl";
import { Tooltip } from "antd";
import "../../../../../../Components/UI/Elements/Title.jsx";
import SubTitle from "../../../../../../Components/UI/Elements/SubTitle.jsx";
import "../../../../../../Components/UI/Elements/MultiAvatar.jsx";
import "../../../../../../Components/UI/Elements/StyledLabel.jsx";
import { StyledCollapse } from "../../../../../../Components/UI/Antd";
import dayjs from "dayjs";
import { FlexContainer } from "../../../../../../Components/UI/Layout";
import "../../../../../../Components/Utils";
import BorderColorIcon from '@mui/icons-material/BorderColor';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { tNow } from "../../../../../../Language/useT";
const Panel = StyledCollapse.Panel;
class EmployeePersonalView extends Component {
    render() {
        const {
            singleEmployee: {
                bloodGroup,
                dob,
            },
            toggleViewType,
        } = this.props;
        console.log("***************", this.props);
        return (
            <>
                <FlexContainer justifyContent="flex-end">
                     <Tooltip title={tNow("Wijzigen")}>
            <BorderColorIcon
              fontSize="small"
              onClick={toggleViewType}
              sx={{ cursor: "pointer" }}
            />
          </Tooltip>
                </FlexContainer>
                <StyledCollapse
                    bordered={false}
                    defaultActiveKey={["0"]}
                    expandIcon={({ isActive }) => (
                         <ArrowForwardIosIcon
      style={{
        transform: isActive ? "rotate(90deg)" : "rotate(0deg)",
        transition: "transform 0.2s",
      }}
    />
                    )}
                >
                    <Panel
                        header={<FormattedMessage
                                id="app.personal"
                                defaultMessage="Personal"
                            />}
                        key="1"
                        style={{}}
                    >
                        <ProfileItemRow //label={tNow("Bloedgroep")}
                            label={<FormattedMessage
                                id="app.bloodgroup"
                                defaultMessage="Blood Group"
                            />}

                            value={bloodGroup} />
                        <ProfileItemRow //label={tNow("Geboortedatum")}
                            label={<FormattedMessage
                                id="app.dateofbirth"
                                defaultMessage="Date Of Birth"
                            />}
                            value={dob && dayjs(dob).isValid() ? dayjs(dob).format("YYYY-MM-DD") : "—"} />
                    </Panel>
                </StyledCollapse>





                {/* <ProfileItemRow label={tNow("Functie")} value={role} /> */}
            </>
        );
    }
}

export default EmployeePersonalView;

const ProfileItemRow = ({ label, value }) => {
    return (
        <FlexContainer
            alignItems="center"
            flexWrap="nowrap"
            style={{ margin: "0.4rem" }}
        >
            <SubTitle style={{ color: "#444", fontWeight: 600 }}>{label}</SubTitle>
            <SubTitle style={{ marginLeft: "-1.125em" }}>{value}</SubTitle>
        </FlexContainer>
    );
};
















