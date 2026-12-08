import { Component } from "react";
import { FormattedMessage } from "react-intl";
import "antd";
import "../../../../../../Components/UI/Elements/Title.jsx";
import SubTitle from "../../../../../../Components/UI/Elements/SubTitle.jsx";
import "../../../../../../Components/UI/Elements/MultiAvatar.jsx";
import "../../../../../../Components/UI/Elements/StyledLabel.jsx";
import { FlexContainer } from "../../../../../../Components/UI/Layout";
import "../../../../../../Components/Utils";
import "dayjs";

import { tNow } from "../../../../../../Language/useT";
class EmployeeAboutView extends Component {
  render() {
    const {
      singleEmployee: {
        emailId,
        employeeId,
        dateOfJoining,
        timeZone,
        tradeCurrency,
        designation,
        department,
        userType,
        level,
        departmentDetails,
        email,
        metaData,
      },

      toggleViewType,
    } = this.props;
    console.log("***************", this.props);
    return (
      <>
        <FlexContainer justifyContent="flex-end">
          {/* <ActionIcon
            //tooltipTitle="Edit"
            tooltiptitle={<FormattedMessage
              id="app.edit"
              defaultMessage="Edit"
            />}
            iconType="edit"
            handleIconClick={toggleViewType}
            size="1em"
          /> */}
        </FlexContainer>
        <ProfileItemRow //label={tNow("E-mail")}
          label={<FormattedMessage
            id="app.email"
            defaultMessage="Email"
          />}
          value={emailId} />
        <ProfileItemRow //label={tNow("Personeelsnummer")}
          label={<FormattedMessage
            id="app.employeeId"
            defaultMessage="Emp Id"
          />}
          value={employeeId} />
        {/* <ProfileItemRow
          //label={tNow("Datum in dienst")}
          label={<FormattedMessage
            id="app.dateOfJoining"
            defaultMessage="Date of Joining"
          />}
          value={dateOfJoining && dayjs(dateOfJoining).isValid() ? dayjs(dateOfJoining).format("YYYY-MM-DD") : "—"}
        /> */}
        {/* <ProfileItemRow //label={tNow("Valuta")}
          label={<FormattedMessage
            id="app.tradeCurrency"
            defaultMessage="Currency"
          />}
          value={tradeCurrency}
        /> */}
        {/* <ProfileItemRow //label={tNow("Functietitel")}
          label={<FormattedMessage
            id="app.designation"
            defaultMessage="Designation"
          />}
          value={designation} /> */}
        {/* <ProfileItemRow //label={tNow("Functie")}
          label={<FormattedMessage
            id="app.department"
            defaultMessage="Function"
          />}
          value={department} /> */}
        {/* <ProfileItemRow // label={tNow("Niveau")}
          label={<FormattedMessage
            id="app.level"
            defaultMessage="Level"
          />}
          value={level || ""} /> */}
        {/* <ProfileItemRow //label={tNow("Details")}
          label={<FormattedMessage
            id="app.details"
            defaultMessage="Details"
          />}
          value={departmentDetails} /> */}
            <ProfileItemRow //label={tNow("Functietitel")}
             label={<FormattedMessage
            id="app.designation"
            defaultMessage="Designation"
          />}
            value={designation} />
        <ProfileItemRow //label={tNow("Afdeling")}
         label={<FormattedMessage
            id="app.department"
            defaultMessage="Department"
          />}
        value={department} />
        <ProfileItemRow //label={tNow("Niveau")}
        label={<FormattedMessage
            id="app.level"
            defaultMessage="Level"
          />}
        value={level || ""} />
        <ProfileItemRow
          label={<FormattedMessage
            id="app.usertype"
            defaultMessage="User type"
          />}
          value={userType} />
{/*
        <ProfileItemRow
          // label={tNow("Leidinggevende")}
          label={<FormattedMessage
            id="app.reportingmanager"
            defaultMessage="Reporting Manager"
          />}
          // value={metaData.email || ""}
          // value={`${metaData.firstName} ${metaData.lastName || ""}`}
        /> */}
        {/* <ProfileItemRow label={tNow("Tijdzone")} value={timeZone} /> */}
        {/* <ProfileItemRow label={tNow("Functie")} value={role} /> */}
      </>
    );
  }
}

export default EmployeeAboutView;

const ProfileItemRow = ({ label, value }) => {
  return (
    <FlexContainer
      alignItems="center"
      flexWrap="nowrap"
      style={{ margin: "0.4rem" }}
    >
      <SubTitle style={{ color: "#444", fontWeight: 600 }}>{label}</SubTitle>
      <SubTitle style={{ marginLeft: "-0.3125em" }}>{value}</SubTitle>
    </FlexContainer>
  );
};
