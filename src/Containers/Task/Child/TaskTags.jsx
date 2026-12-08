import StatusTag from "../../../Components/UI/Patterns/StatusTag";

const PRIORITY = {
  High: { color: "red", id: "app.high", label: "High", rank: 3 },
  Medium: { color: "orange", id: "app.medium", label: "Medium", rank: 2 },
  Low: { color: "green", id: "app.low", label: "Low", rank: 1 },
};
const STATUS = {
  "To Start": { color: "default", id: "app.tostart", label: "To Start" },
  "In Progress": { color: "processing", id: "app.inprogress", label: "In Progress" },
  Completed: { color: "success", id: "app.completed", label: "Completed" },
};
const APPROVAL = {
  Approved: { color: "success", id: "app.approved", label: "Approved" },
  Rejected: { color: "error", id: "app.rejected", label: "Rejected" },
};

export const priorityRank = (value) => PRIORITY[value]?.rank || 0;
export const TaskPriorityTag = ({ value }) => <StatusTag options={PRIORITY} value={value} />;
export const TaskStatusTag = ({ value }) => <StatusTag options={STATUS} value={value} />;
export const TaskApprovalTag = ({ value }) => (value ? <StatusTag options={APPROVAL} value={value} /> : null);
