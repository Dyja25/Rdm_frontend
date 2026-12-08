import { useEffect } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { Button } from "antd";
import { Formik, Form, Field } from "formik";
import "../../../Components/UI/Layout";
import Spacer from "../../../Components/UI/Elements/Spacer.jsx";
// import { shareEmployeePermission, getEmployeePermissionsList } from "../EmployeeAction";
import "../../../Components/Forms/Formik/SelectComponent";
import "../../../Components/Forms/Formik/DatePicker";
import "react-intl";

import { tNow } from "../../../Language/useT";
function EmployeeShareForm(props) {
  useEffect(() => {
    // props.getEmployeePermissionsList();
    // props.getsharePartnerUsers();
  }, []);
//   const permissionList = props.permissionsDataList.map((item) => {
//     return {
//       label: `${item.userName || ""}`,
//       value: item.userId,
//     };
//   });

  function handleReset(resetForm) {
    resetForm();
  }
  // console.log(props.shareUsers);
  return (
    <>
      <Formik
        enableReinitialize
        initialValues={{
        //   userId: props.permissionsDataList.value || [],
        //   type:"employee",
        }}
        onSubmit={(values, { resetForm }) => {
          console.log({
            ...values,
          });

            props.shareEmployeePermission(
            {
                ...values,
            },
             values.userId,
            () => handleReset(resetForm)
          );

        }}
      >
        {({ values }) => (
          <Form className="form-background">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ width: "12em", marginTop: "0.6em" }}>
                <Field
                  name="userId"
                  //  label={tNow("Sponsor")}
                  // label={<FormattedMessage
                  //   id="app.sponserId"
                  //   defaultMessage="Sponsor"
                  // />}
                  placeholder={tNow("Selecteer")}
                  isColumn
                  style={{
                    flexBasis: "80%",
                    width: "100%",
                    // marginTop: "0.25em",
                  }}
                //   component={SelectComponent}
                //   options={Array.isArray(permissionList) ? permissionList : []}
                />
              </div>

              {/* <Popconfirm
                title={tNow("Wil je delen?")}
                onConfirm={() => {
                  props.shareContactEmployeePermission(values);
                }}
                // onCancel={props.getOrganizationLeadsUser}
                okText={tNow("OK")}
                cancelText={tNow("Annuleren")}
              > */}
              <Button
                type="primary"
                htmlType="submit"
                //   disabled={!values.userIds.length}
                // Loading={props.addSharingEmployee}
                style={{
                  marginTop: "0.7em",
                  marginLeft: "0.5em",
                }}
              >
                {tNow("Bekijken")}
              </Button>
              {/* </Popconfirm> */}
            </div>

            <Spacer />
          </Form>
        )}
      </Formik>
    </>
  );
}

const mapStateToProps = ({ employee }) => ({
//   addSharingEmployee: employee.addSharingEmployee,
//      users: team.users,
//      shareUsers: partner.shareUsers,
//   permissionsDataList: employee.permissionsDataList,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
        // shareEmployeePermission,
      //   getUsers,
      //   getsharePartnerUsers,
    //   getEmployeePermissionsList,
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(EmployeeShareForm);
