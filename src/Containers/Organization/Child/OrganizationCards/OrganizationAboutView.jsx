import { Component } from "react";
import { Tooltip } from "antd";
import "../../../../Components/UI/Elements/Title.jsx";
import "../../../../Components/UI/Elements/MultiAvatar.jsx";
import "../../../../Components/UI/Elements/StyledLabel.jsx";
import { FlexContainer } from "../../../../Components/UI/Layout";
import "../../../../Components/Utils";
import BorderColorIcon from '@mui/icons-material/BorderColor';
import { FormattedMessage } from "react-intl";
import { tNow } from "../../../../Language/useT";
class OrganizationAboutView extends Component {
  render() {
    const {
      organization: { industryType, tradeCurrency, companySize },
      toggleViewType,
    } = this.props;
    // console.log(highestLevel);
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
        {/* <OrganizationItemRow
          label={tNow("Boekjaar")}
          value={`${fiscalStartDate} ${fiscalStartMonth}`}
        /> */}
        <OrganizationItemRow //label={tNow("Rapportagevaluta")}
        label={<FormattedMessage
                        id="app.reportingcurrency"
                        defaultMessage="Reporting currency"
                      />}
        value={tradeCurrency} />
        <OrganizationItemRow //label={tNow("Bedrijfsgrootte")}
          label={<FormattedMessage
                        id="app.companysize"
                        defaultMessage="Company Size"
                      />}
         value={companySize} />
        <OrganizationItemRow //label={tNow("Branche")}
          label={<FormattedMessage
                        id="app.industrytype"
                        defaultMessage="Industry type"
                      />}
        value={industryType} />
      </>
    );
  }
}

export default OrganizationAboutView;

const OrganizationItemRow = ({ label, value }) => {
  return (
    <dl className="rdm-org-field">
      <dt>{label}</dt>
      <dd>{value || "—"}</dd>
    </dl>
  );
};
