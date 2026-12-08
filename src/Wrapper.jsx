import PropTypes from 'prop-types';
import { ConfigProvider } from 'antd';
import { ThemeProvider } from 'styled-components';
import nlNL from 'antd/locale/nl_NL';
import enGB from 'antd/locale/en_GB';
import dayjs from './Components/Utils/dateConfig';
import { createAntdTheme, modernLightTheme, modernDarkTheme } from './Theme/tokens';
import { useState, useEffect } from "react";
import { IntlProvider } from "react-intl";
import English from "./Language/en.json";
import Dutch from "./Language/dutch.json";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { setLanguage } from "./Language/LanguageAction";
import { useGuestLocale } from "./Language/useT";

const Wrapper = (props) => {
  const activeTheme = props.themeType === "dark" ? modernDarkTheme : modernLightTheme;
  const guest = useGuestLocale();
  // Signed-in users follow their profile; visitors on the login pages follow the guest choice.
  const locale = props.preferedLanguage ? (props.preferedLanguage === "Dutch" ? "nl" : "en") : guest;
  const [lang, setLang] = useState(locale === "nl" ? Dutch : English);

  useEffect(() => {
    dayjs.locale(locale);
    setLang(locale === "nl" ? Dutch : English);
  }, [locale]);

  return (
    <ConfigProvider locale={locale === "nl" ? nlNL : enGB} theme={createAntdTheme(activeTheme)}><ThemeProvider theme={activeTheme}><IntlProvider locale={locale} messages={lang}>
      {props.children}
    </IntlProvider></ThemeProvider></ConfigProvider>
  );
};

Wrapper.propTypes = { children: PropTypes.node, preferedLanguage: PropTypes.string, themeType: PropTypes.string };

const mapStateToProps = ({ language,auth, theme }) => ({
  language: language.language,
  themeType: theme?.themeType,
  preferedLanguage:auth.userDetails.preferedLanguage
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators({ setLanguage }, dispatch);

export default connect(mapStateToProps, mapDispatchToProps)(Wrapper);
