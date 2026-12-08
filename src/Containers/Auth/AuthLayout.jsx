import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import logo from '../../Assets/Images/stw-logo_page_1.png';
import useT, { setGuestLocale, useGuestLocale } from '../../Language/useT';
import './login.css';

// Shared layout for login, password recovery and activation pages.
export default function AuthLayout({ title, description, children, back = true }) {
  const t = useT();
  const locale = useGuestLocale();
  return (
    <main className="stw-auth">
      <aside className="stw-auth-brand" aria-hidden="true">
        <div className="stw-auth-logo"><span className="stw-auth-logo-mark"><img src={logo} alt="" /></span><strong>Selection to Work</strong></div>
        <div>
          <p className="stw-auth-claim">{t("Selectie met oog voor talent")}</p>
          <div className="stw-auth-bars"><span /><span /><span /><span /></div>
        </div>
        <small>{t("RDM recruitmentomgeving")}</small>
      </aside>
      <section className="stw-auth-panel" aria-labelledby="auth-title">
        <div className="stw-auth-lang" role="group" aria-label={t("Taal")}>
          <button type="button" aria-pressed={locale === 'nl'} className={locale === 'nl' ? 'active' : ''} onClick={() => setGuestLocale('nl')}>NL</button>
          <button type="button" aria-pressed={locale === 'en'} className={locale === 'en' ? 'active' : ''} onClick={() => setGuestLocale('en')}>EN</button>
        </div>
        <div className="stw-auth-form">
          <img className="stw-auth-mobile-logo" src={logo} alt="Selection to Work" />
          <h1 id="auth-title">{title}</h1>
          {description && <p className="stw-auth-description">{description}</p>}
          {children}
          {back && <Link className="rdm-login-forgot" to="/login">{t("Terug naar inloggen")}</Link>}
        </div>
        <footer className="rdm-auth-footer">© {new Date().getFullYear()} Selection to Work</footer>
      </section>
    </main>
  );
}

AuthLayout.propTypes = { title: PropTypes.string, description: PropTypes.node, children: PropTypes.node, back: PropTypes.bool };
