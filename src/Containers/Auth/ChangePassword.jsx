import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Alert, Button, Card, Form, Input } from 'antd';
import axios from 'axios';
import { base_url } from '../../Config/Auth';
import { LOGOUT } from './AuthTypes';
import useT from "../../Language/useT";
export default function ChangePassword() {
  const t = useT();
  const user = useSelector((state) => state.auth.userDetails || {});
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  async function submit({ password }) {
    if (saving) return;
    setSaving(true); setError('');
    try {
      const { data } = await axios.post(`${base_url}/changePassword`, { password, emailId: user.emailId || user.email, organizationId: user.organizationId }, { headers: { Authorization: `Bearer ${sessionStorage.getItem('token') || ''}` }, timeout: 15000 });
      if (data !== true) throw new Error('Save rejected');
      dispatch({ type: LOGOUT });
      navigate('/login?reason=password-reset', { replace: true });
    } catch { setError(t("Het wachtwoord kon niet worden gewijzigd. Probeer opnieuw.")); }
    finally { setSaving(false); }
  }
  return <section style={{ padding: 24, maxWidth: 620, margin: '0 auto' }}>
    <header className="rdm-page-heading rdm-page-header"><div className="rdm-page-header-copy"><h1>{t("Wachtwoord wijzigen")}</h1><p>{t("Na het opslaan log je opnieuw in met je nieuwe wachtwoord.")}</p></div></header>
    <Card><Form layout="vertical" onFinish={submit} requiredMark={false} disabled={saving}>
      <Form.Item label={t("Nieuw wachtwoord")} name="password" rules={[{ required: true, message: t("Vul een nieuw wachtwoord in.") }, { pattern: /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/, message: t("Gebruik minimaal acht tekens, een hoofdletter, cijfer en speciaal teken.") }, { max: 50, message: t("Gebruik maximaal 50 tekens.") }]}><Input.Password autoComplete="new-password" size="large" /></Form.Item>
      <Form.Item label={t("Wachtwoord bevestigen")} name="confirmPassword" dependencies={['password']} rules={[{ required: true, message: t("Bevestig je wachtwoord.") }, ({ getFieldValue }) => ({ validator(_, value) { return !value || value === getFieldValue('password') ? Promise.resolve() : Promise.reject(new Error(t("De wachtwoorden komen niet overeen."))); } })]}><Input.Password autoComplete="new-password" size="large" /></Form.Item>
      {error && <Alert role="alert" type="error" showIcon message={error} style={{ marginBottom: 16 }} />}
      <Button type="primary" htmlType="submit" loading={saving}>{t("Wachtwoord opslaan")}</Button>
    </Form></Card>
  </section>;
}
