import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Tooltip } from 'antd';
import { ApiOutlined, AppstoreOutlined, ArrowLeftOutlined, CloseOutlined, DeleteOutlined, EditOutlined, EnvironmentOutlined, GlobalOutlined, PlusOutlined, QuestionCircleOutlined, TableOutlined } from '@ant-design/icons';
const icons = { api: ApiOutlined, edit: EditOutlined, delete: DeleteOutlined, arrowback: ArrowLeftOutlined, environment: EnvironmentOutlined, plus: PlusOutlined, add: PlusOutlined, close: CloseOutlined, 'appstore-o': AppstoreOutlined, table: TableOutlined, global: GlobalOutlined };
const StyledIconButton = styled.button`
  font-size: ${(props) => props.$size || '1.5625em'};
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  background: transparent;
  color: inherit;
  padding: 4px;
  border-radius: 4px;
  &:focus-visible { outline: 2px solid #3C56A6; outline-offset: 2px; }
`;
export default function ActionIcon({ tooltipTitle, iconType = '', handleIconClick, size, ...rest }) {
  const IconComponent = icons[String(iconType).toLowerCase()] || QuestionCircleOutlined;
  const label = typeof tooltipTitle === 'string' ? tooltipTitle : iconType || 'Actie';
  return <Tooltip title={tooltipTitle || ''}><StyledIconButton type="button" aria-label={label} onClick={handleIconClick} $size={size}><IconComponent {...rest} /></StyledIconButton></Tooltip>;
}
ActionIcon.propTypes = { tooltipTitle: PropTypes.node, iconType: PropTypes.string, handleIconClick: PropTypes.func, size: PropTypes.oneOfType([PropTypes.string, PropTypes.number]) };
