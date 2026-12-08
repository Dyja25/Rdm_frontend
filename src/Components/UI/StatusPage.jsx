import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { Button } from "antd";
import { tNow } from "../../Language/useT";
import "./StatusPage.css";

// Full-width status message (404, 403, unexpected errors) in the SelectionToWork style.
export default function StatusPage({ code, tone = "blue", title, text, actionLabel, actionTo = "/dashboard", onAction }) {
  const label = actionLabel || tNow("Naar het dashboard");
  return (
    <section className="stw-status" role={tone === "red" ? "alert" : "status"}>
      <span className={`stw-status-code tone-${tone}`}>{code}</span>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
      {onAction ? <Button type="primary" size="large" onClick={onAction}>{label}</Button> : <Link to={actionTo}><Button type="primary" size="large">{label}</Button></Link>}
    </section>
  );
}

StatusPage.propTypes = { code: PropTypes.node, tone: PropTypes.oneOf(["blue", "red", "orange"]), title: PropTypes.string, text: PropTypes.string, actionLabel: PropTypes.string, actionTo: PropTypes.string, onAction: PropTypes.func };
