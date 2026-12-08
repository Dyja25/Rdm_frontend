import { Component } from "react";
import { Tooltip } from "antd";
import "../../../../Helpers/Function/Functions";
import "../../../../Components/UI/Elements/Title.jsx";
import SubTitle from "../../../../Components/UI/Elements/SubTitle.jsx";
import "../../../../Components/UI/Elements/MultiAvatar.jsx";
import "../../../../Components/UI/Elements/StyledLabel.jsx";
import BorderColorIcon from '@mui/icons-material/BorderColor';
import dayjs from "dayjs";
import { FlexContainer } from "../../../../Components/UI/Layout";
import "../../../../Components/Utils";
import { FormattedMessage } from "react-intl";

import { tNow } from "../../../../Language/useT";
class ProfileStatsView extends Component {
  render() {
    const {
      user: {
        emailId,
        employeeId,
        phoneNo,
        mobileNo,
        linkedinPublicUrl,
        twitter,
        dateOfJoining,
        countryDialCode,
        countryDialCode1,
        timeZone,
      },
      toggleViewType,
    } = this.props;
    const mobile = `${countryDialCode1 || ""} ${mobileNo || ""}`;
    const phon = `${countryDialCode || ""} ${phoneNo || ""}`;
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
        <ProfileItemRow //label={tNow("E-mail")}
        label={<FormattedMessage
          id="app.email"
          defaultMessage="Email "
        />}
         value={emailId} />
        <ProfileItemRow label={tNow("Personeelsnummer")} value={employeeId} />
        <ProfileItemRow
          // label={tNow("Datum in dienst")}
          label={<FormattedMessage
          id="app.dateofjoining"
          defaultMessage="Date Of Joining "
        />}
          value={
            dateOfJoining ? dayjs(dateOfJoining).format("YYYY-MM-DD") : ""
          }
        />
        <ProfileItemRow //label={tNow("Telefoon")}
         label={<FormattedMessage
          id="app.phone#"
          defaultMessage="Phone #"
        />}
        value={phon} />
        {/* <ProfileItemRow label={tNow("Telefoon")} value={phoneNo} /> */}
        {/* <ProfileItemRow label={tNow("Mobiel")} value={mobileNo} /> */}
        <ProfileItemRow //label={tNow("Mobiel")}
         label={<FormattedMessage
          id="app.mobile#"
          defaultMessage="Mobile #"
        />}
         value={mobile} />
        <ProfileItemRow label={tNow("LinkedIn")} value={linkedinPublicUrl || ""} />
        <ProfileItemRow label={tNow("Twitter/X")} value={twitter || ""} />
        {/* <ProfileItemRow label={tNow("Niveau")} value={level || ""} /> */}
        <ProfileItemRow //label={tNow("Tijdzone")}
        label={<FormattedMessage
          id="app.timezone"
          defaultMessage="Time Zone"
        />}
        value={timeZone} />
      </>
    );
  }
}

export default ProfileStatsView;

const ProfileItemRow = ({ label, value }) => {
  return (
    <div className="rdm-profile-data-row">
      <span>{label}</span>
      <span>{value || "—"}</span>
    </div>
  );
};
