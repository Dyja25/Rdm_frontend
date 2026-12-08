import { Component } from "react";
import PageHeader from "../../../../../Components/UI/Patterns/PageHeader";
import { FormattedMessage } from 'react-intl';
import EmployeeDetailActionLeft from "./EmployeeDetailActionLeft.jsx";

import { tNow } from "../../../../../Language/useT";
class EmployeeDetailHeader extends Component {
  render() {
    return (
      <PageHeader subtitle={tNow("Persoonsgegevens, opleiding, werkervaring, contract en documenten.")} title={<FormattedMessage id="app.employeedetails" defaultMessage="Employee details" />} actions={<EmployeeDetailActionLeft />} />
    );
  }
}

export default EmployeeDetailHeader;
