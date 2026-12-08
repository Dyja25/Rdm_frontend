import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Alert, Spin } from 'antd';
import AuthLayout from './AuthLayout';
import { validateRecoveryLink } from './passwordRecovery';
import useT from "../../Language/useT";
export default function EmailValidation() {
  const t = useT();
  const { employeeId, token, emailId, organizationId } = useParams();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    validateRecoveryLink({ employeeId, token, emailId, organizationId })
      .then((identity) => { if (active) navigate('/setPassword', { replace: true, state: identity }); })
      .catch(() => { if (active) setError(t("De link is ongeldig, verlopen of kon niet worden gecontroleerd. Vraag een nieuwe herstellink aan.")); });
    return () => { active = false; };
  }, [employeeId, token, emailId, organizationId, navigate]);
  return <AuthLayout title={t("Link controleren")} description={t("We controleren of je een nieuw wachtwoord kunt instellen.")}>
    {error ? <Alert role="alert" type="error" showIcon message={error} /> : <div role="status" className="rdm-auth-loading"><Spin /><span>{t("Een ogenblik…")}</span></div>}
  </AuthLayout>;
}
