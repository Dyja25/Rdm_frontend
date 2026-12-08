import PropTypes from 'prop-types';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import StatusPage from '../../Components/UI/StatusPage';
import { canAccessRoute } from './routeAccess';
import useT from "../../Language/useT";
export default function RouteAccess({ children }) {
  const t = useT();
  const { pathname } = useLocation();
  const user = useSelector((state) => state.auth.userDetails || {});
  return canAccessRoute(pathname, user) ? children : <StatusPage code="403" tone="red" title={t("Geen toegang")} text={t("Je rol heeft geen toegang tot dit onderdeel. Vraag je beheerder om de juiste rechten.")} />;
}

RouteAccess.propTypes = { children: PropTypes.node };
