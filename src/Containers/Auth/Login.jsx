import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Alert, Button, Form, Input } from 'antd';
import AuthLayout from './AuthLayout';
import { login } from './AuthAction';
import useT from "../../Language/useT";
export default function Login() {
  const t = useT();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const logging = useSelector((state) => state.auth.logging);
  const reason = new URLSearchParams(location.search).get('reason');
  async function submit(values) {
    if (logging) return;
    await dispatch(login({ userName: values.userName.trim(), password: values.password }, navigate));
  }
  return <AuthLayout title={t("Welkom terug")} description={t("Log in om verder te gaan in je RDM-werkruimte.")} back={false}>
    {reason === 'session-expired' && <Alert type="warning" showIcon message={t("Je sessie is verlopen. Log opnieuw in.")} style={{ marginBottom: 20 }} />}
    {reason === 'password-reset' && <Alert type="success" showIcon message={t("Je wachtwoord is gewijzigd. Log opnieuw in.")} style={{ marginBottom: 20 }} />}
    <Form layout="vertical" onFinish={submit} requiredMark={false} disabled={logging}>
      <Form.Item name="userName" label={t("E-mailadres")} rules={[{ required: true, message: t("Vul je e-mailadres in.") }, { type: 'email', transform: (value) => value?.trim(), message: t("Vul een geldig e-mailadres in.") }]}><Input autoComplete="username" type="email" placeholder={t("naam@organisatie.nl")} size="large" /></Form.Item>
      <Form.Item name="password" label={t("Wachtwoord")} rules={[{ required: true, message: t("Vul je wachtwoord in.") }]}><Input.Password autoComplete="current-password" placeholder={t("Vul je wachtwoord in")} size="large" /></Form.Item>
      <Button type="primary" htmlType="submit" loading={logging} block size="large">{t("Inloggen")}</Button>
    </Form>
    <Link className="rdm-login-forgot" to="/forgotPassword">{t("Wachtwoord vergeten?")}</Link>
  </AuthLayout>;
}
