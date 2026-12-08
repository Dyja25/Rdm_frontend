import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Alert, Button, DatePicker, Form, Input, Select, Spin, message } from "antd";
import { SaveOutlined } from "@ant-design/icons";
import WorkspaceLayout from "../components/WorkspaceLayout";
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { rdmRecruitmentApi } from "../services/rdmRecruitmentApi";
import { departmentOptions, partnerOptions, roleOptions, skillOptions } from "../services/workspaceUi";
import useT from "../../../Language/useT";

export default function QuickTalentPage() {
  const t = useT();
  const navigate = useNavigate();
  const { data, loading, error, context, refresh } = useRecruitmentWorkspaceData();
  const [submitting, setSubmitting] = useState(false);

  const options = useMemo(() => ({
    skills: skillOptions(data.skills),
    departments: departmentOptions(data.departments),
    roles: roleOptions(data.talentRoles.length ? data.talentRoles : data.roles),
    partners: partnerOptions(data.partners),
  }), [data]);

  const handleSubmit = async (values) => {
    if (submitting) return;
    setSubmitting(true);
    try {
      const created = await rdmRecruitmentApi.createCandidate(values, context);
      message.success(t("Talent is opgeslagen."));
      await refresh();
      navigate(`/recruitment-workspace/talent/${encodeURIComponent(created.candidateId)}`);
    } catch (err) {
      const errorMessage = err?.response?.data?.message || err?.response?.data || err?.message || t("Talent opslaan mislukt.");
      message.error(String(errorMessage));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <WorkspaceLayout title={t("Talent toevoegen")} subtitle={t("Voeg een kandidaat toe aan je talentenbestand.")}>
      {loading ? <Spin /> : error ? <div className="rw-error-state">{String(error)}</div> : (
        <section className="rw-panel rw-narrow-panel">
          <Form layout="vertical" disabled={submitting} onFinish={handleSubmit} initialValues={{ currency: context.currency, workpreference: "Remote", category: "White" }}>
            <div className="rw-form-grid three">
              <Form.Item label={t("Voornaam")} name="firstName" rules={[{ required: true, whitespace: true, message: t("Vul een voornaam in.") }]}><Input /></Form.Item>
              <Form.Item label={t("Achternaam")} name="lastName" rules={[{ required: true, whitespace: true, message: t("Vul een achternaam in.") }]}><Input /></Form.Item>
              <Form.Item label={t("E-mail")} name="emailId" rules={[{ required: true, message: t("E-mail is verplicht.") }, { type: "email", message: t("Vul een geldig e-mailadres in.") }]}><Input /></Form.Item>
              <Form.Item label={t("Telefoon")} name="mobileNumber"><Input /></Form.Item>
              <Form.Item label="LinkedIn" name="linkedin_public_url"><Input /></Form.Item>
              <Form.Item label={t("Beschikbaar vanaf")} name="availableDate"><DatePicker className="rw-full" /></Form.Item>
              <Form.Item label={t("Afdeling")} name="departmentId"><Select showSearch optionFilterProp="label" options={options.departments} /></Form.Item>
              <Form.Item label={t("Functie")} name="roleTypeId"><Select showSearch optionFilterProp="label" options={options.roles} /></Form.Item>
              <Form.Item label={t("Vendor")} name="partnerId"><Select showSearch optionFilterProp="label" options={options.partners} /></Form.Item>
              <Form.Item label={t("Skills")} name="skills" className="rw-grid-span-3"><Select mode="multiple" showSearch optionFilterProp="label" options={options.skills} /></Form.Item>
              <Form.Item label={t("Gewenst tarief")} name="billing"><Input /></Form.Item>
              <Form.Item label={t("Valuta")} name="currency"><Input /></Form.Item>
              <Form.Item label={t("Werkvoorkeur")} name="workpreference"><Select options={[["Remote", "Op afstand"], ["Hybrid", "Hybride"], ["Office", "Op kantoor"]].map(([value, label]) => ({ value, label: t(label) }))} /></Form.Item>
              <Form.Item label={t("Korte notitie")} name="notes" className="rw-grid-span-3"><Input.TextArea rows={4} /></Form.Item>
              <div className="rw-grid-span-3">
                <Alert
                  type="info"
                  showIcon
                  message={t("Documenten toevoegen na opslaan")}
                  description={t("Sla eerst het talent op. Open daarna in het dossier de tab Documenten/CV en kies Document toevoegen.")}
                />
              </div>
            </div>
            <div className="rw-sticky-actions inline">
              <Button onClick={() => navigate(-1)}>{t("Annuleren")}</Button>
              <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={submitting}>{t("Talent opslaan")}</Button>
            </div>
          </Form>
        </section>
      )}
    </WorkspaceLayout>
  );
}
