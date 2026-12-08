import { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Alert, Button, Form, Input } from 'antd';
import AuthLayout from './AuthLayout';
import { saveRecoveredPassword } from './passwordRecovery';
import useT from "../../Language/useT";
export default function SetPassword() {
  const t = useT();
  const { state: identity } = useLocation();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const verified = identity?.employeeId && identity?.organizationId && identity?.emailId && identity?.token;
  const submit = async ({ password }) => {
    setBusy(true); setError('');
    try { await saveRecoveredPassword(identity, password); navigate('/login?reason=password-reset', { replace: true }); }
    catch (err) { setError(err?.message || t("Opslaan mislukt. Probeer opnieuw.")); }
    finally { setBusy(false); }
  };
  return <AuthLayout title={t("Nieuw wachtwoord")} description={t("Gebruik minimaal acht tekens, een hoofdletter, cijfer en speciaal teken.")}>
    {!verified ? <Alert type="warning" showIcon message={t("Open de link uit je e-mail")} description={<Link to="/forgotPassword">{t("Vraag een nieuwe herstellink aan")}</Link>} /> :
      <Form layout="vertical" onFinish={submit} requiredMark={false}>
        <Form.Item label={t("Nieuw wachtwoord")} name="password" rules={[{ required: true, message: t("Vul een nieuw wachtwoord in.") }, { pattern: /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/, message: t("Gebruik minimaal acht tekens, een hoofdletter, cijfer en speciaal teken.") }]}><Input.Password autoComplete="new-password" size="large" disabled={busy} /></Form.Item>
        <Form.Item label={t("Wachtwoord bevestigen")} name="confirmPassword" dependencies={['password']} rules={[{ required: true, message: t("Bevestig je wachtwoord.") }, ({ getFieldValue }) => ({ validator(_, value) { return !value || value === getFieldValue('password') ? Promise.resolve() : Promise.reject(new Error(t("De wachtwoorden komen niet overeen."))); } })]}><Input.Password autoComplete="new-password" size="large" disabled={busy} /></Form.Item>
        {error && <Alert role="alert" type="error" message={error} className="rdm-form-alert" />}
        <Button type="primary" htmlType="submit" loading={busy} block size="large">{t("Wachtwoord opslaan")}</Button>
      </Form>}
  </AuthLayout>;
}
