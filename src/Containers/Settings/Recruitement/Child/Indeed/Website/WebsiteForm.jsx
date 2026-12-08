import 'prop-types';
import { useEffect } from "react";
import { bindActionCreators } from "redux";
import { connect } from 'react-redux';
//import { SelectComponent } from "../../../../../../Components/Forms/Formik/SelectComponent";
import { FlexContainer } from '../../../../../../Components/UI/Layout'
import { InputComponent } from '../../../../../../Components/Forms/Formik/InputComponent';
import { SelectComponent } from '../../../../../../Components/Forms/Formik/SelectComponent';
import { Button, Switch } from "antd";
import { Formik, Form, Field } from "formik";
import {
  getEmployeelist,
  // handleEmployeeDrawerForAdmin,
} from "../../../../../Employees/EmployeeAction";
import Spacer from "../../../../../../Components/UI/Elements/Spacer.jsx";
import { FormattedMessage } from "react-intl";
import { getWebsite,addWebsite } from '../../../../SettingsAction';
import StyledLabel from "../../../../../../Components/UI/Elements/StyledLabel.jsx";
import "../../../../../../Components/Forms/Formik/SearchSelect";


import { tNow } from "../../../../../../Language/useT";
    function WebsiteForm(props) {
        useEffect(() =>{
          props.getWebsite( props.organizationId);
          props.getEmployeelist();
        },[]);
        console.log(props.website.length && props.website[0].ip)

        const employeeNameOption = props.employees.map((item) => {
          return {
            label: `${item.fullName || ""}`,
            value: item.employeeId,
          };
        });
  return (
    <>
      <Formik
      enableReinitialize
        initialValues={{
          url: props.website.length && props.website[0].url,
          ip:  props.website.length && props.website[0].ip,
          orgId: props.organizationId,
          assignToUserId: props.website.length && props.website[0].assignToUserId
        }}
        onSubmit={(values) => {
            props.addWebsite(
                {
                    ...values,
                },
                props.organizationId
            )
        }}
      >
        {({ values }) => (
          <Form className="form-background">
            <div style={{ display: "flex", justifyContent: "space-between",alignItems: "center" }}>
              <div
                style={{
                  height: "100%",
                  width: "60%",
                }}
              >
              <FlexContainer justifyContent= "space-between">
              <div style={{width:"45%"}}>
                <Field
                  label={tNow("URL")}
                  name="url"
                  type="text"
                  width={"100%"}
                  //   placeholder={tNow("E-mail")}
                  // value={values.userName}
                  component={InputComponent}
                />
                </div>
                <div style={{width:"45%"}}>

                <Field
                  label={tNow("IP-adres")}
                  name="ip"
                  type="text"
                  width={"100%"}
                  //   placeholder={tNow("E-mail")}
                  // value={values.userName}
                  component={InputComponent}
                />
                </div>
                </FlexContainer>
                <Spacer />
                {/* <FlexContainer justifyContent="space-between">
                  <StyledLabel>{tNow("Talent uit dit kanaal wordt toegewezen aan")}</StyledLabel>
                  <div style={{ width: "45%" }}>
                      <Field
                        name="assignToUserId"
                        // isColumnWithoutNoCreate
                        isColumn

                        width={"47%"}

                        isRequired
                        component={SelectComponent}
                        options={Array.isArray(employeeNameOption) ? employeeNameOption : []}
                      />
                      </div>
                      </FlexContainer> */}
                      <FlexContainer justifyContent="space-between">
                      <div style={{ width: "65%" }}>
                      <FlexContainer justifyContent="space-between">
                      <StyledLabel >
                        {/* Talent From This Channel Will be Assigned to */}
                        <FormattedMessage id="app.talentFromThisChannel" defaultMessage="Talent From This Channel Will be Assigned to" />
                        </StyledLabel>
                      <Switch
                        // checked={this.state.availability}
                        // onChange={this.handleAvailability}
                        // disabled={this.state.availability}
                        checkedChildren="Internal"
                        unCheckedChildren="External"
                      />
                      </FlexContainer>
                      </div>
                      <div style={{ width: "30%" }}>
                       <Field
                        name="assignToUserId"
                        // isColumnWithoutNoCreate
                        isColumn

                        width={"47%"}

                        isRequired
                        component={SelectComponent}
                        options={Array.isArray(employeeNameOption) ? employeeNameOption : []}
                      />
                      </div>

                      </FlexContainer>
              </div>
              </div>
              <Spacer style={{ marginTop: "1.25em" }} />

              <FlexContainer justifyContent="flex-end">
                <Button
                      type="primary"
                      htmlType="submit"
                      Loading={props.addingWebsite}
                      className='mr-gap'
                    >{tNow("Bijwerken")}
                    </Button>
                    </FlexContainer>
                     </Form>
        )}
      </Formik>
    </>
  );
}

const mapStateToProps = ({ auth,settings,employee }) => ({
  // user: auth.userDetails,
  // userId: auth.userDetails.userId,
  organizationId: auth.userDetails.organizationId,
  website: settings.website,
  employees: employee.employees,
  userId:auth.userId,
      addingWebsite: settings.addingWebsite,
      addingWebsiteError: settings.addingWebsiteError,
      fetchingWebsite: settings.fetchingWebsite,
      fetchingWebsiteError: settings.fetchingWebsiteError,
});


const mapDispatchToProps = (dispatch) =>
bindActionCreators(
    {
        getWebsite,
        getEmployeelist,
        addWebsite,
      },dispatch);

export default connect(mapStateToProps, mapDispatchToProps)(WebsiteForm)
