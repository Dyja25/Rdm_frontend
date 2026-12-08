import { Card, Typography, Space, Button } from 'antd';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { canAccessRoute } from '../../Helpers/Auth/routeAccess';

export default function AccountOverview() {
  const user = useSelector((state) => state.auth.userDetails || {});
  return <section style={{ padding: 24, maxWidth: 960, margin: '0 auto' }}>
    <Typography.Title level={1}>Overzicht</Typography.Title>
    <Card><Typography.Title level={2}>Welkom in je werkruimte</Typography.Title>
      <Typography.Paragraph>Gebruik het menu om de onderdelen te openen die voor jouw account beschikbaar zijn.</Typography.Paragraph>
      <Space wrap><Link to="/profile"><Button>Mijn profiel</Button></Link>
        {canAccessRoute('/demand', user) && <Link to="/demand"><Button>Aanvragen</Button></Link>}
      </Space>
    </Card>
  </section>;
}
