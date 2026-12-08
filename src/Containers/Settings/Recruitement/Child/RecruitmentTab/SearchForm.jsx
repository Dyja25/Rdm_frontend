import 'antd';
import { useEffect, useState } from 'react';
import { Formik, Form } from "formik";
import { Switch, Popconfirm } from "antd";
import { bindActionCreators } from "redux";
import { connect } from "react-redux";
import "../../../../../Components/Forms/Formik/SwitchComponent";
import { FlexContainer } from "../../../../../Components/UI/Layout";
import StyledLabel from "../../../../../Components/UI/Elements/StyledLabel.jsx";
import Spacer from "../../../../../Components/UI/Elements/Spacer.jsx";
import {addingPermissionAccess,getPermissionAccess} from "../../../SettingsAction";
import { FormattedMessage } from 'react-intl';
import { tNow } from "../../../../../Language/useT";
function SearchForm(props) {
  useEffect(() => {
    props.getPermissionAccess(props.orgId);

  }, []);

  const { candidateIntenalVisibleInd } = props.permissionAccess;
  console.log(candidateIntenalVisibleInd);
  const [toggle, setToggle] = useState(candidateIntenalVisibleInd)

  function handleCandidateClick(checked) {
    console.log(candidateIntenalVisibleInd);
    if (candidateIntenalVisibleInd) {
      //disable url
      props.addingPermissionAccess({
        ...props.permissionAccess,
       orgId: props.orgId,
       candidateIntenalVisibleInd:candidateIntenalVisibleInd? false : true,
              }, );
      setToggle(candidateIntenalVisibleInd ? false : true);
    } else {

      props.addingPermissionAccess({
         ...props.permissionAccess,
       orgId: props.orgId,
       candidateIntenalVisibleInd:candidateIntenalVisibleInd? false : true,
         }, props.orgId);
      setToggle(candidateIntenalVisibleInd ? false : true);
       }

  }


  const { adminCandidateShareInd } = props.permissionAccess;
  console.log(adminCandidateShareInd);
 const [shareInd, setShareInd] = useState(adminCandidateShareInd)

 function handleShareClick(checked) {
    console.log(adminCandidateShareInd);
   if (adminCandidateShareInd) {
     //disable url
     props.addingPermissionAccess({
        ...props.permissionAccess,
       orgId: props.orgId,
       adminCandidateShareInd:adminCandidateShareInd? false : true,
      }, );
      setShareInd( adminCandidateShareInd ? false : true);
   } else {

     props.addingPermissionAccess({
        ...props.permissionAccess,
       orgId: props.orgId,
       adminCandidateShareInd:adminCandidateShareInd? false : true,
     }, props.orgId);
     setShareInd(adminCandidateShareInd ? false : true);
   }

 }


  const { candidateExternalVisibleInd } = props.permissionAccess;
  console.log(candidateExternalVisibleInd);
 const [externalInd, setExternalInd] = useState(candidateExternalVisibleInd)

 function handleExternalClick(checked) {
    console.log(candidateExternalVisibleInd);
   if (candidateExternalVisibleInd) {
     //disable url
     props.addingPermissionAccess({
        ...props.permissionAccess,
       orgId: props.orgId,
       candidateExternalVisibleInd:candidateExternalVisibleInd? false : true,
      }, );
      setExternalInd( candidateExternalVisibleInd ? false : true);
   } else {

     props.addingPermissionAccess({
        ...props.permissionAccess,
       orgId: props.orgId,
       candidateExternalVisibleInd:candidateExternalVisibleInd? false : true,
     }, props.orgId);
     setExternalInd(candidateExternalVisibleInd ? false : true);
   }

 }



  const { adminCandidateSearchInd } = props.permissionAccess;
  console.log(adminCandidateSearchInd);
 const [searchInd, setSearchInd] = useState(adminCandidateSearchInd)

 function handleSearchClick(checked) {
    console.log(adminCandidateSearchInd);
   if (adminCandidateSearchInd) {
     //disable url
     props.addingPermissionAccess({
        ...props.permissionAccess,
       orgId: props.orgId,
       adminCandidateSearchInd:adminCandidateSearchInd? false : true,
      }, );
      setSearchInd( adminCandidateSearchInd ? false : true);
   } else {

     props.addingPermissionAccess({
        ...props.permissionAccess,
       orgId: props.orgId,
       adminCandidateSearchInd:adminCandidateSearchInd? false : true,
     }, props.orgId);
     setSearchInd(adminCandidateSearchInd ? false : true);
   }

 }
 function handleCancel() {
   if (adminCandidateSearchInd) {
    setSearchInd(true);
   } else {
    setSearchInd(false);
   }
 }


   return (
    <>
    <Formik
        initialValues={{
          type: undefined,
        }}
        onSubmit={(values) => {}}
      >
        {({ values }) => (
            <Form className="form-background">
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div
                style={{
                  height: "100%",
                  width: "40%",
                }}
              >
                 <FlexContainer justifyContent="space-between">
              <div><StyledLabel>
                {/* Talent visible to internal user */}
                 {/* Cancel */}
                                      <FormattedMessage
                                        id="app.talentvisibleinternaluser"
                                        defaultMessage="Talent visible to internal user"
                                      />
                </StyledLabel></div>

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
               checked={toggle||candidateIntenalVisibleInd}
              checkedChildren="Yes"
              unCheckedChildren="No"
            />
          </Popconfirm>
                    </div>
                </FlexContainer>
                <Spacer style={{ marginTop: "1.25em" }} />
              <FlexContainer justifyContent="space-between">
              <div><StyledLabel>
                {/* Internal user can share talent */}
                 <FormattedMessage
                                        id="app.internalusercansharetalent"
                                        defaultMessage="Internal user can share talent"
                                      />
                </StyledLabel></div>

              <div>
              <Popconfirm
            title={tNow("Wil je de status wijzigen?")}
             onConfirm={handleShareClick}
            onCancel={handleCancel}
            okText={tNow("OK")}
            cancelText={tNow("Annuleren")}
          >
            <Switch
              style={{ width: "5em" }}
               checked={shareInd||adminCandidateShareInd}
              checkedChildren="Yes"
              unCheckedChildren="No"
            />
          </Popconfirm>
                    </div>
                 </FlexContainer>
                 <Spacer style={{ marginTop: "1.25em" }} />
            <FlexContainer justifyContent="space-between">
            <div><StyledLabel>
              {/* Talent visible to external user */}
                <FormattedMessage
                                        id="app.talentvisibletoexternaluser"
                                        defaultMessage="Talent visible to external user"
                                      />
              </StyledLabel></div>
                   <div>
                   <Popconfirm
            title={tNow("Wil je de status wijzigen?")}
              onConfirm={handleExternalClick}
             onCancel={handleCancel}
            okText={tNow("OK")}
            cancelText={tNow("Annuleren")}
          >
            <Switch
              style={{ width: "5em" }}
               checked={externalInd||candidateExternalVisibleInd}
              checkedChildren="Yes"
              unCheckedChildren="No"
            />
          </Popconfirm>
                    </div>
              </FlexContainer>
              <Spacer style={{ marginTop: "1.25em" }} />
              <FlexContainer justifyContent="space-between">
              <div><StyledLabel>
                {/* Talent visible to external user on search */}
                   <FormattedMessage
                                        id="app.talentvisibleexternalusersearch"
                                        defaultMessage="Talent visible to external user on search"
                                      />
                </StyledLabel></div>

              <div>

              <Popconfirm
            title={tNow("Wil je de status wijzigen?")}
             onConfirm={handleSearchClick}
             onCancel={handleCancel}
            okText={tNow("OK")}
            cancelText={tNow("Annuleren")}
          >
            <Switch
              style={{ width: "5em" }}
               checked={searchInd||adminCandidateSearchInd}
              checkedChildren="Yes"
              unCheckedChildren="No"
            />
          </Popconfirm>
                      {/* <Field
                        name="visibleExUserSearch"
                        component={SwitchComponent}
                       data={values.visibleExUserSearch}
                        checkedChildren={"Yes"}
                        unCheckedChildren={"No"}
                      /> */}
                    </div>
                </FlexContainer>
                </div></div></Form>
        )}
      </Formik>
    </>
  );
}

const mapStateToProps = ({ settings, auth }) => ({
  permissionAccess:settings.permissionAccess,
    orgId: auth.userDetails.organizationId,
   userId: auth.userDetails.userId,
  fetchingPermissionAccess:settings.fetchingPermissionAccess,
  fetchingPermissionAccessError:settings.fetchingPermissionAccessError,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      // getPermissions,
      // addingPermissions
      // getThirdPartyMonetizeAccess,
      getPermissionAccess,
      addingPermissionAccess
    },
    dispatch
  );

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(SearchForm);
