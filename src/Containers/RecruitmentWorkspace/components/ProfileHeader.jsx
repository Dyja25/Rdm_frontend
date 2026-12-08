import PropTypes from "prop-types";
import "../stw-workspace.css";

const initials = (name = "") => String(name).split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "?";

// Header card for detail pages (talent, customer, contact, opportunity, vendor,
// employee): avatar with initials, name, badges, key facts and the main actions.
// tone follows the domain colour: green = talent, blue = relations/vacancies,
// orange = workflow, navy = organisation.
export default function ProfileHeader({ name, subtitle, tone = "blue", round = false, badges = [], facts = [], actions }) {
  return (
    <section className={`stw-profile tone-${tone}`}>
      <div className="stw-profile-main">
        <span className={`stw-profile-avatar${round ? " round" : ""}`} aria-hidden="true">{initials(name)}</span>
        <div className="stw-profile-text">
          <div className="stw-profile-title">
            <h2>{name}</h2>
            {badges.filter((badge) => badge?.label).map((badge) => (
              <span key={badge.label} className={`stw-badge ${badge.tone || ""}`}>{badge.label}</span>
            ))}
          </div>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {actions && <div className="stw-profile-actions">{actions}</div>}
      </div>
      {facts.length > 0 && (
        <dl className="stw-profile-facts">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value === undefined || fact.value === null || fact.value === "" ? "—" : fact.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}

ProfileHeader.propTypes = {
  name: PropTypes.node,
  subtitle: PropTypes.node,
  tone: PropTypes.oneOf(["blue", "green", "orange", "red", "navy"]),
  round: PropTypes.bool,
  badges: PropTypes.arrayOf(PropTypes.shape({ label: PropTypes.node, tone: PropTypes.string })),
  facts: PropTypes.arrayOf(PropTypes.shape({ label: PropTypes.string, value: PropTypes.node })),
  actions: PropTypes.node,
};
