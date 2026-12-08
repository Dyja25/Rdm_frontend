import { Component } from "react";
import Title from "../../../../Components/UI/Elements/Title.jsx";
import "../../../../Components/UI/Elements/SubTitle.jsx";
import MultiAvatar from "../../../../Components/UI/Elements/MultiAvatar.jsx";
import { FlexContainer } from "../../../../Components/UI/Layout";
import "../../../../Components/Utils";
import BorderColorIcon from '@mui/icons-material/BorderColor';
import { Tooltip } from "antd";
import { tNow } from "../../../../Language/useT";
class OrganizationOverviewView extends Component {
  render() {
    const {
      organization: { organizationName, imageId, imageURL },
      toggleViewType,
    } = this.props;
    return (
      <>
        <FlexContainer justifyContent="space-between">
          <FlexContainer justifyContent="flex-start" flexWrap="nowrap">
            <div style={{ width: "3.75em" }}>
              <MultiAvatar
                primaryTitle={organizationName}
                imageId={imageId}
                imageURL={imageURL}
              />
            </div>
            <FlexContainer flexDirection="row">
              <Title fontSize={"1.375em"}>{organizationName}</Title>
              {/* <SubTitle>{designation}</SubTitle> */}
            </FlexContainer>
          </FlexContainer>
          <Tooltip title={tNow("Wijzigen")}>
            <BorderColorIcon
              fontSize="small"
              onClick={toggleViewType}
              sx={{ cursor: "pointer" }}
            />
          </Tooltip>
        </FlexContainer>

        {/* <SubTitle>{email}</SubTitle> */}
        {/* <SubTitle>{designation}</SubTitle> */}
      </>
    );
  }
}

export default OrganizationOverviewView;
