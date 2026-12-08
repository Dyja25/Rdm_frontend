import { Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useIntl } from 'react-intl';
import PropTypes from 'prop-types';

export default function DossierAddAction({ onClick }) {
  const intl = useIntl();
  const label = intl.formatMessage({ id: 'app.create', defaultMessage: 'Create' });
  return <Button className="rdm-dossier-add" type="text" size="small" icon={<PlusOutlined />} aria-label={label} title={label} onClick={event => { event.stopPropagation(); onClick?.(event); }} />;
}
DossierAddAction.propTypes = { onClick: PropTypes.func };
