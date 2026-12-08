import "react";
import PropTypes from "prop-types";
import { FormattedMessage } from "react-intl";

// Leave totals as dashboard-style metric cards.
const display = (value) => (value === undefined || value === null || value === "" ? "—" : value);

function LeaveJumpstart({ leaveFetching = {} }) {
  const { leaveBalance, totalAppliedLeaves, totalLeaves, totalPendingLeaves } = leaveFetching;
  const cards = [
    { id: "app.maximumleaves", label: "Maximum Leaves", value: totalLeaves, hint: "Toegekend dit jaar" },
    { id: "app.totalleavesapplied", label: "Total Leaves Applied", value: totalAppliedLeaves, hint: "Ingediende aanvragen" },
    { id: "app.pending", label: "Pending", value: totalPendingLeaves, hint: "Wacht op goedkeuring", tone: "warning" },
    { id: "app.leavebalance", label: "Leave Balance", value: leaveBalance, hint: "Resterend saldo", tone: Number(leaveBalance) < 0 ? "danger" : undefined },
  ];
  return (
    <div className="rdm-metric-grid">
      {cards.map((card) => (
        <div key={card.id} className={`rdm-metric-card${card.tone ? ` is-${card.tone}` : ""}`}>
          <span><FormattedMessage id={card.id} defaultMessage={card.label} /></span>
          <strong>{display(card.value)}</strong>
          <small>{card.hint}</small>
        </div>
      ))}
    </div>
  );
}
// The reducer starts with an empty array until the summary has loaded.
LeaveJumpstart.propTypes = { leaveFetching: PropTypes.oneOfType([PropTypes.object, PropTypes.array]) };
export default LeaveJumpstart;
