import PropTypes from "prop-types";

export default function PageHeader({ title, subtitle, actions, children }) {
  return (
    <header className="rdm-page-heading rdm-page-header">
      <div className="rdm-page-header-copy">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        {children}
      </div>
      {actions && <div className="rdm-page-header-actions">{actions}</div>}
    </header>
  );
}

PageHeader.propTypes = {
  title: PropTypes.node.isRequired,
  subtitle: PropTypes.node,
  actions: PropTypes.node,
  children: PropTypes.node,
};
