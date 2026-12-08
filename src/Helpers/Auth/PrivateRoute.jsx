import { useEffect } from "react";
import { useNavigate,Navigate } from "react-router-dom";
import { connect } from "react-redux";
import { readSessionToken, readSessionUser } from "./sessionData";
import {
  setFiscalTimeIntervalReport,
} from "../../Containers/Auth/AuthAction";
const PrivateRoute = ({ token, setFiscalTimeIntervalReport, children }) => {
  const navigate = useNavigate();
  useEffect(() => {
    const user = readSessionUser();
    if (user.fiscalMapper) {
      setFiscalTimeIntervalReport(
        user
      );
    }
    if (!token) {
      sessionStorage.clear();
      navigate("/login");
    }
  }, [token, setFiscalTimeIntervalReport, navigate]);
  if (!readSessionToken()) {
    return <Navigate to="/login" replace />;
  }
  return children;
};
const mapStateToProps = ({ auth }) => ({
  token: auth.token || readSessionToken(),
});
const mapDispatchToProps = {
  setFiscalTimeIntervalReport,
};
export default connect(mapStateToProps, mapDispatchToProps)(PrivateRoute);
