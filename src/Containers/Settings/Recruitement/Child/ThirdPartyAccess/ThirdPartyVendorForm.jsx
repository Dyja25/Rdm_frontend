//

import { useEffect, useState } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { Switch, Popconfirm } from "antd";
import { FlexContainer, MainWrapper } from "../../../../../Components/UI/Layout";
import "../../../../../Components/UI/Elements/StyledLabel.jsx";
import Spacer from "../../../../../Components/UI/Elements/Spacer.jsx";
import { getThirdPartyAccess,addingThirdPartyAccess } from "../../../SettingsAction";

import { tNow } from "../../../../../Language/useT";
function ThirdPartyVendorForm(props) {
  useEffect(() => {
    props.getThirdPartyAccess(props.orgId);
  }, []);

   const { partnerContactInd } = props.thirdPartyAccess;
   console.log(partnerContactInd);
  const [toggle, setToggle] = useState(partnerContactInd)

  function handlePartnerContactClick(checked) {
     console.log(partnerContactInd);
    if (partnerContactInd) {
      //disable url
      props.addingThirdPartyAccess({
         ...props.thirdPartyAccess,
        orgId: props.orgId,
        partnerContactInd:partnerContactInd? false : true,
        }, );
       setToggle( partnerContactInd ? false : true);
    } else {

      props.addingThirdPartyAccess({
         ...props.thirdPartyAccess,
        orgId: props.orgId,
        partnerContactInd:partnerContactInd? false : true,
      }, props.orgId);
    setToggle(partnerContactInd ? false : true);
    }

  }


  const { partnerAiInd } = props.thirdPartyAccess;
  console.log(partnerAiInd);
 const [partnerInd, setPartnerInd] = useState(partnerAiInd)

 function handlePartnerAIClick(checked) {
    console.log(partnerAiInd);
   if (partnerAiInd) {
     //disable url
     props.addingThirdPartyAccess({
        ...props.thirdPartyAccess,
       orgId: props.orgId,
       partnerAiInd:partnerAiInd? false : true,
      }, );
     setPartnerInd( partnerAiInd ? false : true);
   } else {

     props.addingThirdPartyAccess({
        ...props.thirdPartyAccess,
       orgId: props.orgId,
       partnerAiInd:partnerAiInd? false : true,
     }, props.orgId);
     setPartnerInd(partnerAiInd ? false : true);
   }

 }
 function handleCancel() {
   if (partnerAiInd) {
    setPartnerInd(true);
   } else {
    setPartnerInd(false);
   }
 }
  return (
    <MainWrapper style={{ height: "446px", width:"", overflow: "auto" }}>


      <Spacer />
       <FlexContainer style={{ width: "52%", justifyContent: "space-between" }}>
        <p>{tNow("Toegang tot vendorportaal")}</p>
        <div>
          <Popconfirm
            title={tNow("Wil je de status wijzigen?")}
             onConfirm={handlePartnerContactClick}
            onCancel={handleCancel}
            okText={tNow("OK")}
            cancelText={tNow("Annuleren")}
          >
            <Switch
              style={{ width: "5em" }}
               checked={toggle||partnerContactInd}
              checkedChildren="Yes"
              unCheckedChildren="No"
            />
          </Popconfirm>
        </div>
      </FlexContainer>
      <Spacer />
      <FlexContainer style={{ width: "52%", justifyContent: "space-between" }}>
        <p>{tNow("AI-assistentie aan")}</p>
        <div>
          <Popconfirm
            title={tNow("Wil je de status wijzigen?")}
             onConfirm={handlePartnerAIClick}
            onCancel={handleCancel}
            okText={tNow("OK")}
            cancelText={tNow("Annuleren")}
          >
            <Switch
              style={{ width: "5em" }}
               checked={partnerInd||partnerAiInd}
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
  thirdPartyAccess:settings.thirdPartyAccess,
   userId: auth.userDetails.userId,
  fetchingThirdPartyVendorAccess:settings.fetchingThirdPartyVendorAccess,
  fetchingThirdPartyVendorAccessError:settings.fetchingThirdPartyVendorAccessError,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      getThirdPartyAccess,
      addingThirdPartyAccess
    },
    dispatch
  );

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ThirdPartyVendorForm);
