import { useEffect, useState } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { Switch, Popconfirm } from "antd";
import { FlexContainer, MainWrapper } from "../../../../../Components/UI/Layout";
import "../../../../../Components/UI/Elements/StyledLabel.jsx";
import Spacer from "../../../../../Components/UI/Elements/Spacer.jsx";
import { addingComplianceGdpr,getComplianceGdpr } from "../../../SettingsAction";

import { tNow } from "../../../../../Language/useT";
function ComplianceForm(props) {
  useEffect(() => {
    props.getComplianceGdpr(props.orgId);
    }, []);
   const { gdprApplicableInd } = props.gdprCompliance;
   console.log(gdprApplicableInd);
  const [toggle, setToggle] = useState(gdprApplicableInd)
  function handleCandidateClick(checked) {
     console.log(gdprApplicableInd);
    if (gdprApplicableInd) {
      //disable url
       props.addingComplianceGdpr({
        orgId: props.orgId,
        gdprApplicableInd:gdprApplicableInd ? false : true,

    },);
    setToggle(gdprApplicableInd ? false : true);
   } else {

      props.addingComplianceGdpr({
        orgId: props.orgId,
        gdprApplicableInd:gdprApplicableInd? false : true,
       }, props.orgId);
      setToggle(gdprApplicableInd ? false : true);

    }

  }
  function handleCancel() {
    if (gdprApplicableInd) {
      setToggle(true);
    } else {
      setToggle(false);
    }
}

  return (
    <MainWrapper style={{ height: "90vh", width:"", overflow: "auto" }}>

       <div>
      {/* <StyledLabel>
           {tNow("Klik om te delen")}
      </StyledLabel> */}
      {/* <PermissionForm /> */}
      </div>

      <Spacer />
       <FlexContainer style={{ width: "52%", justifyContent: "space-between" }}>
        <p>{tNow("AVG van toepassing")}</p>
        <div>
          <Popconfirm
            title={tNow("Wil je de status wijzigen?")}
             onConfirm={handleCandidateClick}
            onCancel={handleCancel}
            okText={tNow("OK")}
            cancelText={tNow("Annuleren")}
          >
            <Switch
              style={{ width: "5em" }}
               checked={toggle||gdprApplicableInd}
              checkedChildren="Yes"
              unCheckedChildren="No"
            />
          </Popconfirm>
        </div>
      </FlexContainer>
    </MainWrapper>
  );
}

const mapStateToProps = ({ settings, auth }) => ({
  orgId: auth.userDetails.organizationId,
  userId: auth.userDetails.userId,
  gdprCompliance:settings.gdprCompliance,
  fetchingComplianceGdpr:settings.fetchingComplianceGdpr,
  fetchingComplianceGdprError:settings.fetchingComplianceGdprError,

});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
     addingComplianceGdpr,
     getComplianceGdpr,
    },
    dispatch
  );

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ComplianceForm);

