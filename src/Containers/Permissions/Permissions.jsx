import PageHeader from "../../Components/UI/Patterns/PageHeader";
import "react";
import "../../Components/UI/Elements/StyledLabel.jsx";
import PermissionsDetails from "./PermissionsDetails.jsx";
import { tNow } from "../../Language/useT";
function Permissions(props) {
  return (
    <section className="rdm-admin-page rdm-permissions-page">
      <PageHeader title={tNow("Rechten")} subtitle={tNow("Bekijk en beheer welke onderdelen gedeeld worden.")} />
            <PermissionsDetails />
    </section>
  );
}
export default Permissions;
