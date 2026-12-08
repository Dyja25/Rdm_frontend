import { Component } from "react";
import "antd";
import "../../../../Components/UI/Elements/Title.jsx";
import SubTitle from "../../../../Components/UI/Elements/SubTitle.jsx";
import "../../../../Components/UI/Elements/MultiAvatar.jsx";
import "../../../../Components/UI/Elements/StyledLabel.jsx";
import { FlexContainer } from "../../../../Components/UI/Layout";
import "../../../../Components/Utils";
import { FormattedMessage } from "react-intl";
import { tNow } from "../../../../Language/useT";
class ProfileAboutView extends Component {
  render() {
    const {
      user: {
        currency,
        designation,
        department,

        label,
        metaData,
      },
      toggleViewType,
    } = this.props;
    console.log("***************", this.props);
    return (
      <>
        <FlexContainer justifyContent="flex-end">
          {/* <ActionIcon
            tooltipTitle="Edit"
            iconType="edit"
            handleIconClick={toggleViewType}
            size="1em"
          /> */}
        </FlexContainer>
        <ProfileItemRow //label={tNow("Valuta")}
         label={<FormattedMessage
          id="app.currency"
          defaultMessage="Currency"
        />}
        value={currency} />
        <ProfileItemRow //label={tNow("Functietitel")}
         label={<FormattedMessage
          id="app.designation"
          defaultMessage="Designation"
        />}
        value={designation} />
        <ProfileItemRow //label={tNow("Functie")}
          label={<FormattedMessage
          id="app.function"
          defaultMessage="Function"
        />}
         value={department} />
        <ProfileItemRow //label={tNow("Niveau")}
        label={<FormattedMessage
          id="app.level"
          defaultMessage="Level"
        />}
         value={label} />
        <ProfileItemRow
          // label={tNow("Manager")}
          label={<FormattedMessage
          id="app.manager"
          defaultMessage="Manager"
        />}
          // value={metaData.firstName  && metaData.lastName || ""}
          // value={`${metaData.firstName} ${metaData.lastName || ""}`}
        />
        {/* <ProfileItemRow label={tNow("Details")} value={departmentDetails} /> */}
        {/* <ProfileItemRow label={tNow("Gebruikerstype")} value={userType} /> */}
        {/* <ProfileItemRow label={tNow("Functie")} value={role} /> */}
      </>
    );
  }
}

export default ProfileAboutView;

const ProfileItemRow = ({ label, value }) => {
  return (
    <div className="rdm-profile-data-row"><span>{label}</span><span>{value || "—"}</span></div>
  );
};
