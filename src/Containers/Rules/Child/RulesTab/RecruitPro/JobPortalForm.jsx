import { useEffect, useState } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { Switch, Popconfirm } from "antd";
import { FlexContainer, MainWrapper } from "../../../../../Components/UI/Layout";
import "../../../../../Components/UI/Elements/StyledLabel.jsx";
import Spacer from "../../../../../Components/UI/Elements/Spacer.jsx";
import { addingSourcingAccess, getSourcingAccess } from "../../../../Settings/SettingsAction";


import { tNow } from "../../../../../Language/useT";
function SourcingForm(props) {
  useEffect(() => {
    props.getSourcingAccess(props.orgId);
  }, []);
  const { talentOutRichInd } = props.sourcingAccess;
  console.log(talentOutRichInd);
  const [toggle, setToggle] = useState(talentOutRichInd)
    function handleCandidateClick(checked) {
     console.log(talentOutRichInd);
    if (talentOutRichInd) {
      //disable url
      props.addingSourcingAccess({
        orgId: props.orgId,
        talentOutRichInd:talentOutRichInd? false : true,
      }, );
      setToggle(talentOutRichInd ? false : true);
    } else {

      props.addingSourcingAccess({
        orgId: props.orgId,
        talentOutRichInd: talentOutRichInd ? false : true,
      }, props.orgId);
      setToggle(talentOutRichInd ? false : true);
    }

  }
  function handleCancel() {
    if (talentOutRichInd) {
      setToggle(true);
    } else {
      setToggle(false);
    }
  }

  return (
    <MainWrapper style={{ height: "446px", width:"", overflow: "auto" }}>

       <div>
      {/* <StyledLabel>
           {tNow("Klik om te delen")}
      </StyledLabel> */}
      {/* <PermissionForm /> */}
      </div>

      <Spacer />
       <FlexContainer style={{ width: "52%", justifyContent: "space-between" }}>
        <p>{tNow("Talent benaderen")}</p>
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
               checked={toggle || talentOutRichInd}
              checkedChildren="Passive"
              unCheckedChildren="AI enabled"
            />
          </Popconfirm>
        </div>
        <Spacer marginTop="30px" />

      </FlexContainer>
          </MainWrapper>


  );

}


const mapStateToProps = ({ settings, auth }) => ({
     userId: auth.userDetails.userId,
     orgId: auth.userDetails.organizationId,
     sourcingAccess:settings.sourcingAccess,
  fetchingSourcingAccess:settings.fetchingSourcingAccess,
  fetchingSourcingAccessError:settings.fetchingSourcingAccessError,

});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      getSourcingAccess,
      addingSourcingAccess,

    },
    dispatch
  );

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(SourcingForm);
