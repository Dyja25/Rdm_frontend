import { Tag } from "antd";
import { FormattedMessage } from "react-intl";

// Shows a coloured tag with a translated text label, so status is never conveyed by colour alone.
// `options` maps a raw API value to { color, id, label }; unknown values are shown as-is.
function StatusTag({ options, value }) {
  const meta = options[value];
  if (!meta) return value ? <Tag>{value}</Tag> : <span aria-label="Onbekend">—</span>;
  return <Tag color={meta.color}><FormattedMessage id={meta.id} defaultMessage={meta.label} /></Tag>;
}
export default StatusTag;
