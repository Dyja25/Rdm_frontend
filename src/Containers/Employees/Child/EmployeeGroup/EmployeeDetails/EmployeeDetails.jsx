import { useEffect, lazy, Suspense } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";

import EmployeeDetailHeader from "./EmployeeDetailHeader.jsx";
import ProfileHeader from "../../../../RecruitmentWorkspace/components/ProfileHeader.jsx";
import { tNow } from "../../../../../Language/useT";
import dayjs from "dayjs";
import {
  FlexContainer,
  MainWrapper,
} from "../../../../../Components/UI/Layout";
import { useParams } from "react-router-dom";
import { BundleLoader } from "../../../../../Components/Placeholder";
import { getEmployeeById } from "../../../EmployeeAction";
import '../../../../../Components/UI/Patterns/DossierTabs.css';
const EmployeeDetailLeft = lazy(() => import("./EmployeeDetailLeft.jsx"));
const EmployeeDetailRight = lazy(() => import("./EmployeeDetailRight.jsx"));

function EmployeeDetails (props) {
     const { employeeId } = useParams();

  useEffect(() => {
      props.getEmployeeById(employeeId);
    }, []);
    const { singleEmployee, fetchingEmployeeById } = props;

    return (
      <>
        <EmployeeDetailHeader />
        {props.fetchingEmployeeById ? (
          <MainWrapper>
            <BundleLoader />
          </MainWrapper>
        ) : (
          <FlexContainer>
            {singleEmployee?.employeeId && (
              <div style={{ width: "100%" }}>
                <ProfileHeader
                  tone="navy"
                  round
                  name={singleEmployee.fullName || [singleEmployee.firstName, singleEmployee.lastName].filter(Boolean).join(" ") || tNow("Medewerker")}
                  subtitle={[singleEmployee.designation || singleEmployee.designationName, singleEmployee.departmentName || singleEmployee.department].filter(Boolean).join(" · ") || null}
                  badges={[
                    { label: tNow(singleEmployee.suspendInd ? "Geblokkeerd" : "Actief"), tone: singleEmployee.suspendInd ? "red" : "green" },
                    singleEmployee.role && { label: singleEmployee.role, tone: "blue" },
                  ]}
                  facts={[
                    { label: tNow("E-mail"), value: singleEmployee.emailId || singleEmployee.email },
                    { label: tNow("Mobiel"), value: [singleEmployee.countryDialCode, singleEmployee.mobileNo].filter(Boolean).join(" ") },
                    { label: tNow("Leidinggevende"), value: singleEmployee.reportingManagerName },
                    { label: tNow("Datum in dienst"), value: singleEmployee.dateOfJoining ? dayjs(singleEmployee.dateOfJoining).format("DD-MM-YYYY") : null },
                  ]}
                />
              </div>
            )}
            <Suspense fallback={""}>
              <div className="rdm-dossier-shell">
                <div>
                  <EmployeeDetailLeft  singleEmployee= {singleEmployee}/>
                </div>
                <div>
                  <EmployeeDetailRight singleEmployee= {singleEmployee}/>
                </div>
              </div>
            </Suspense>
          </FlexContainer>
        )}
      </>
    );
  
}

const mapStateToProps = ({ employee }) => ({
  fetchingEmployeeById: employee.fetchingEmployeeById,
  singleEmployee: employee.singleEmployee,
});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators({ getEmployeeById }, dispatch);

export default connect(mapStateToProps, mapDispatchToProps)(EmployeeDetails);
