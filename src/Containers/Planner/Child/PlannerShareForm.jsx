import { useEffect } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { Formik, Form, Field } from "formik";
import Spacer from "../../../Components/UI/Elements/Spacer.jsx";
import { getEmployeelist } from "../../Employees/EmployeeAction";
import { SelectComponent } from "../../../Components/Forms/Formik/SelectComponent";
import { DatePicker } from "../../../Components/Forms/Formik/DatePicker";

import { tNow } from "../../../Language/useT";
function PlannerShareForm(props) {
  useEffect(() => {
    props.getEmployeelist();
    // props.getsharePartnerUsers();
  }, []);
  const employeesData = props.employees.map((item) => {
    return {
      label: `${item.salutation || ""} ${item.firstName ||
        ""} ${item.middleName || ""} ${item.lastName || ""}`,
      value: item.employeeId,
    };
  });
  // console.log(props.shareUsers);
  return (
    <>
      <Formik
        enableReinitialize
        initialValues={{
          employeeIds: props.employees.value || [],
        }}
        onSubmit={(values) => { }}
      >
        {({ values }) => (
          <Form className="form-background">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
            <div style={{ marginTop: "0.4em" }}>
              <Field
                name="date"
                component={DatePicker}
                isColumn
                width={"100%"}
                value={values.date}
                inlineLabel
                style={{
                  flexBasis: "80%",
                  height: "2.0625em",
                  // width: "100%",
                  // marginTop: "0.25em",
                }}
              />
              </div>
              &nbsp; &nbsp;
              <div style={{ width: "12em", marginTop: "0.6em" }}>
              <Field
                    name="employeeIds"
                    nolabel
                    mode
                    // isRequired
                    // width={"100%"}
                    placeholder={tNow("Kies een collega")}
                    style={{
                    flexBasis: "100%",
                    height: "2em",
                    width: "100%",
                    // width: "22.6em",
                    // marginTop: "0.5em",
                //     display: "flex",
                // justifyContent: "space-between",
                    // marginTop: "0.25em",
                  }}
                    component={SelectComponent}
                    options={Array.isArray(employeesData) ? employeesData : []}
                  />
              </div>

              {/* <Popconfirm
                title={tNow("Wil je delen?")}
                // onConfirm={() => {
                //   props.sharePartner(values);
                // }}
                // onCancel={props.getOrganizationLeadsUser}
                okText={tNow("OK")}
                cancelText={tNow("Annuleren")}
              >
                <Button
                  type="primary"
                  htmlType="submit"
                //   disabled={!values.userIds.length}
                //   Loading={props.addSharingPartner}
                  style={{
                    marginTop: "0.5625em",
                    marginLeft: "0.5em",
                  }}
                >
                  {tNow("Delen")}
                </Button>
              </Popconfirm> */}
            </div>

            <Spacer />
          </Form>
        )}
      </Formik>
    </>
  );
}

const mapStateToProps = ({ partner, team, employee }) => ({
  //   addSharingPartner: partner.addSharingPartner,
  //   users: team.users,
  //   shareUsers: partner.shareUsers,
  employees: employee.employees,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      //   sharePartner,
      //   getUsers,
      //   getsharePartnerUsers,
      getEmployeelist,
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(PlannerShareForm);
