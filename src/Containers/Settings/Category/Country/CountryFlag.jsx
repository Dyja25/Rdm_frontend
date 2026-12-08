import 'react';
import ReactCountryFlag from 'react-country-flag';

import { tNow } from "../../../../Language/useT";
const CountryFlag = ({ countryCode }) => {
  if (!countryCode || countryCode.length !== 2) {
    return <span>{tNow("Ongeldige landcode")}</span>;
  }

  return <ReactCountryFlag countryCode={countryCode} svg />;
};

export default CountryFlag;