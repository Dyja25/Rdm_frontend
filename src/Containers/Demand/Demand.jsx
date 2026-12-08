import { Button, Result } from 'antd';
import { Link } from 'react-router-dom';
export default function Demand() {
  return <Result status="info" title="Aanvragen zijn nog niet beschikbaar" subTitle="Deze module is nog niet aangesloten. Neem contact op met je accountmanager om een aanvraag door te geven." extra={<Link to="/dashboard"><Button type="primary">Naar het overzicht</Button></Link>} />;
}
