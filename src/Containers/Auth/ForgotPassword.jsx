import { useState } from 'react';
import { Alert, Button, Form, Input } from 'antd';
import AuthLayout from './AuthLayout';
import { requestPasswordReset } from './passwordRecovery';
import useT from "../../Language/useT";
export default function ForgotPassword() {
  const t = useT();
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const submit = async ({ email }) => {
    setBusy(true); setError('');
    try { await requestPasswordReset(email); setSent(true); }
    catch { setError(t("De herstelmail kon niet worden aangevraagd. Controleer je verbinding en probeer opnieuw.")); }
    finally { setBusy(false); }
  };
  return <AuthLayout title={t("Wachtwoord vergeten?")} description={t("Vraag een link aan om je wachtwoord opnieuw in te stellen.")}>
    {sent ? <Alert type="success" showIcon role="status" message={t("Controleer je e-mail")} description={t("Als dit e-mailadres bij ons bekend is, ontvang je een herstelmail. Controleer ook je ongewenste e-mail.")} /> :
      <Form layout="vertical" onFinish={submit} requiredMark={false}>
        <Form.Item name="email" label={t("E-mailadres")} rules={[{ required: true, message: t("Vul je e-mailadres in.") }, { type: 'email', message: t("Vul een geldig e-mailadres in.") }]}>
          <Input type="email" autoComplete="email" placeholder={t("naam@organisatie.nl")} size="large" disabled={busy} />
        </Form.Item>
        {error && <Alert type="error" showIcon role="alert" message={error} className="rdm-form-alert" />}
        <Button type="primary" htmlType="submit" block size="large" loading={busy}>{t("Herstellink aanvragen")}</Button>
      </Form>}
  </AuthLayout>;
}
