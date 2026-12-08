import { Component } from "react";
import { Tooltip } from "antd";
import { FormattedMessage } from "react-intl";
// import { elipsize } from "../../../../Helpers/Function/Functions";
import "../../../../../../Components/UI/Elements/Title.jsx";
import SubTitle from "../../../../../../Components/UI/Elements/SubTitle.jsx";
import "../../../../../../Components/UI/Elements/MultiAvatar.jsx";
import "../../../../../../Components/UI/Elements/StyledLabel.jsx";
import BorderColorIcon from '@mui/icons-material/BorderColor';
import dayjs from "dayjs";
import { FlexContainer } from "../../../../../../Components/UI/Layout";
import "../../../../../../Components/Utils";
import { tNow } from "../../../../../../Language/useT";
class EmployeeStatusView extends Component {
  render() {
    const {
      singleEmployee: {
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
        tradeCurrency,
        designation,
        department,
        userType,
        level,
        departmentDetails,
        // mataData: { firstName, lastName, email },
      },

      toggleViewType,
    } = this.props;
    const mobile = `${countryDialCode1 || ""} ${mobileNo || ""}`;
    const phone = `${countryDialCode || ""} ${phoneNo || ""}`;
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
        {/* <ProfileItemRow //label={tNow("E-mail")}
          label={<FormattedMessage
            id="app.emailId"
            defaultMessage="Email"
          />}
          value={emailId} />
        <ProfileItemRow //label={tNow("Personeelsnummer")}
          label={<FormattedMessage
            id="app.employeeId"
            defaultMessage="Emp Id"
          />}
          value={employeeId} /> */}
        <ProfileItemRow //label={tNow("Telefoon")}
          label={<FormattedMessage
            id="app.phone"
            defaultMessage="Phone #"
          />}
          value={phone} />
        {/* <ProfileItemRow
          //label={tNow("Datum in dienst")}
          label={<FormattedMessage
            id="app.dateOfJoining"
            defaultMessage="Date of Joining"
          />}
          value={dateOfJoining && dayjs(dateOfJoining).isValid() ? dayjs(dateOfJoining).format("YYYY-MM-DD") : "—"}
        /> */}
        <ProfileItemRow //label={tNow("Mobiel")}
          label={<FormattedMessage
            id="app.mobile#"
            defaultMessage="Mobile #"
          />}
         value={mobile} />
        <ProfileItemRow label={tNow("LinkedIn")} value={linkedinPublicUrl || ""} />
        <ProfileItemRow label={tNow("Twitter/X")} value={twitter || ""} />
        <ProfileItemRow //label={tNow("Datum in dienst")}
  label={<FormattedMessage
            id="app.dateofjoining"
            defaultMessage="Date of Joining"
          />}
        value={dateOfJoining && dayjs(dateOfJoining).isValid() ? dayjs(dateOfJoining).format("YYYY-MM-DD") : "-"} />
        <ProfileItemRow //label={tNow("Valuta")}
        label={<FormattedMessage
            id="app.currency"
            defaultMessage="Currency"
          />}
        value={tradeCurrency} />
        {/* <ProfileItemRow label={tNow("Functietitel")} value={designation} />
        <ProfileItemRow label={tNow("Afdeling")} value={department} />
        <ProfileItemRow label={tNow("Niveau")} value={level || ""} /> */}
        {/* <ProfileItemRow label={tNow("Details")} value={departmentDetails} /> */}
        <ProfileItemRow //label={tNow("Leidinggevende")}
         label={<FormattedMessage
            id="app.reportingManager"
            defaultMessage="Reporting Manager"
          />}
        />
        <ProfileItemRow //label={tNow("Tijdzone")}
        label={<FormattedMessage
            id="app.timezone"
            defaultMessage="Time Zone"
          />}
         value={timeZone} />
        {/* <ProfileItemRow label={tNow("Niveau")} value={level || ""} /> */}
        {/* <ProfileItemRow label={tNow("Tijdzone")} value={timeZone} /> */}
        {/* <ProfileItemRow label={tNow("Leidinggevende")} value={mataData.firstName} /> */}
      </>
    );
  }
}

export default EmployeeStatusView;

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
      // style={{ marginLeft: "-4rem" }}
      >
        <Tooltip title={value} placement="topLeft">
          {/* {elipsize(value, 27)} */}
          {value}
        </Tooltip>
      </SubTitle>
    </FlexContainer>
  );
};
