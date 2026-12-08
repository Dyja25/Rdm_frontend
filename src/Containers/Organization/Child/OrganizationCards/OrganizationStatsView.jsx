import { Component } from "react";
import { Tooltip } from "antd";
import "../../../../Components/UI/Elements/Title.jsx";
import "../../../../Components/UI/Elements/MultiAvatar.jsx";
import "../../../../Components/UI/Elements/StyledLabel.jsx";
import BorderColorIcon from '@mui/icons-material/BorderColor';
import { FlexContainer } from "../../../../Components/UI/Layout";
import "../../../../Components/Utils";
import { normalizeExternalUrl } from "./externalUrl";
import { tNow } from "../../../../Language/useT";
class OrganizationStatsView extends Component {
  render() {
    const {
      organization: {
        organizationUrl,
        facebook,
        twitter,

        linkedinUrl,
      },
      toggleViewType,
    } = this.props;
    // const mobile = `${countryDialCode || ""} ${mobileNo || ""}`;
    // const phon = `${countryDialCode1 || ""} ${phoneNo || ""}`;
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
        <OrganizationItemRow label={tNow("Website")} value={organizationUrl} isLink />
        {/* <OrganizationItemRow label={tNow("Mobiel")} value={""} />
        <OrganizationItemRow label={tNow("Telefoon")} value={""} /> */}
        <OrganizationItemRow label={tNow("Twitter/X")} value={twitter} />
        <OrganizationItemRow label={tNow("LinkedIn")} value={linkedinUrl} />
        <OrganizationItemRow label={tNow("Facebook")} value={facebook} />
      </>
    );
  }
}

export default OrganizationStatsView;

const OrganizationItemRow = ({ label, value, isLink }) => {
  const linkUrl = isLink ? normalizeExternalUrl(value) : null;
  return (
    <dl className="rdm-org-field">
      <dt>{label}</dt>
      <dd>{linkUrl ? <a href={linkUrl} target="_blank" rel="noopener noreferrer">{value}</a> : value || "—"}</dd>
    </dl>
  );
};
