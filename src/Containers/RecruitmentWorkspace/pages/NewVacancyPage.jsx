import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Alert, Button, Card, DatePicker, Form, Input, InputNumber, Radio, Select, Spin, message } from "antd";
import { DeleteOutlined, PlusOutlined, SaveOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import WorkspaceLayout from "../components/WorkspaceLayout";
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { getEntityId, rdmRecruitmentApi } from "../services/rdmRecruitmentApi";
import { contactOptions, customerOptions, departmentOptions, opportunityOptions, partnerOptions, recruiterOptions, roleOptions, skillOptions, stagesForWorkflow, workflowOptions } from "../services/workspaceUi";
import { enumOptions } from "../services/workspaceUi";

import useT from "../../../Language/useT";
const createEmptyVacancy = (workflowId) => ({
  _clientKey: crypto.randomUUID(),
  requirementName: "",
  jobOrder: "",
  number: 1,
  department: undefined,
  role: undefined,
  skills: [],
  recruitmentProcessId: workflowId,
  category: "White",
  experience: "",
  type: "Permanent",
  workPreference: "Hybrid",
  closeByDate: dayjs(),
  avilableDate: dayjs(),
  endDate: dayjs().add(1, "year"),
  location: "",
  description: "",
  billing: "",
  sponserId: undefined,
  partnerId: [],
  recruitersId: [],
});

export default function NewVacancyPage() {
  const t = useT();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedOpportunityId = searchParams.get("opportunityId");
  const [form] = Form.useForm();
  const { data, loading, error, context, refresh } = useRecruitmentWorkspaceData();
  const [mode, setMode] = useState("existing");
  const [submitting, setSubmitting] = useState(false);
  const [savedOpportunityId, setSavedOpportunityId] = useState(null);
  const defaultWorkflowId = data.publishedWorkflows[0]?.recruitmentProcessId || data.workflows[0]?.recruitmentProcessId;
  const [vacancies, setVacancies] = useState([createEmptyVacancy(defaultWorkflowId)]);
  const [opportunityContacts, setOpportunityContacts] = useState([]);

  useEffect(() => {
    setVacancies((items) => items.map((item) => item.recruitmentProcessId ? item : { ...item, recruitmentProcessId: defaultWorkflowId }));
  }, [defaultWorkflowId]);



  const options = useMemo(() => ({
    opportunities: opportunityOptions(data.opportunities),
    customers: customerOptions(data.customers),
    contacts: contactOptions(data.contacts),
    departments: departmentOptions(data.departments),
    roles: roleOptions(data.roles),
    skills: skillOptions(data.skills),
    workflows: workflowOptions(data.publishedWorkflows.length ? data.publishedWorkflows : data.workflows),
    recruiters: recruiterOptions(data.recruiters),
    partners: partnerOptions(data.partners),
    currencies: data.currencies.map((item) => ({ value: item.currencyName || item.currency || item.code, label: item.currencyName || item.currency || item.code })).filter((item) => item.value),
  }), [data]);

  const updateVacancy = (index, field, value) => {
    setVacancies((items) => items.map((item, i) => i === index ? { ...item, [field]: value } : item));
  };

  const addVacancy = () => setVacancies((items) => [...items, createEmptyVacancy(defaultWorkflowId)]);
  const removeVacancy = (index) => setVacancies((items) => items.filter((_, i) => i !== index));

  const handleOpportunityChange = useCallback(async (opportunityId) => {
    const opportunity = data.opportunities.find((item) => String(getEntityId(item, ["opportunityId", "id"])) === String(opportunityId));
    if (opportunity?.customerId) {
      const contacts = await rdmRecruitmentApi.fetchCustomerContacts(opportunity.customerId).catch(() => []);
      setOpportunityContacts(contacts);
    } else {
      setOpportunityContacts([]);
    }
  }, [data.opportunities]);

  useEffect(() => {
    if (preselectedOpportunityId) {
      setMode("existing");
      form.setFieldsValue({ opportunityId: preselectedOpportunityId });
      handleOpportunityChange(preselectedOpportunityId);
    }
  }, [preselectedOpportunityId, form, handleOpportunityChange]);

  const handleSubmit = async (values) => {
    if (!vacancies.length) {
      message.error(t("Voeg minimaal één vacature toe."));
      return;
    }
    const missingWorkflow = vacancies.some((item) => !item.recruitmentProcessId);
    if (missingWorkflow) {
      message.error(t("Kies per vacature een workflow."));
      return;
    }
    if (submitting) return;
    if (vacancies.some((item) => !item.requirementName.trim() || !Number.isInteger(item.number) || item.number < 1)) {
      message.error(t("Vul voor elke vacature een titel en een geldig aantal posities in.")); return;
    }
    if (vacancies.some((item) => item.endDate && item.avilableDate && item.endDate.isBefore(item.avilableDate, "day"))) {
      message.error(t("De einddatum mag niet vóór de startdatum liggen.")); return;
    }
    const completed = new Set();
    setSubmitting(true);
    try {
      let opportunityId = savedOpportunityId || values.opportunityId;
      if (mode === "new" && !savedOpportunityId) {
        const created = await rdmRecruitmentApi.createOpportunity(values.opportunity || {}, context);
        opportunityId = getEntityId(created, ["opportunityId", "id"]);
        if (!opportunityId && typeof created === "string") opportunityId = created;
        if (!opportunityId) throw new Error("De opportunity is mogelijk opgeslagen. Controleer de opportunitylijst voordat je opnieuw opslaat.");
        setSavedOpportunityId(opportunityId);
      }
      if (!opportunityId) throw new Error("Kies een bestaande Opportunity of maak een nieuwe Opportunity aan.");

      for (const vacancy of vacancies) {
        await rdmRecruitmentApi.createRequirement(vacancy, { ...context, opportunityId });
        completed.add(vacancy._clientKey);
      }
      message.success(t(vacancies.length === 1 ? "1 vacature opgeslagen." : "{n} vacatures opgeslagen.", { n: vacancies.length }));
      await refresh();
      navigate("/recruitment-workspace/vacatures");
    } catch (err) {
      if (completed.size) {
        setVacancies((items) => items.filter((item) => !completed.has(item._clientKey)));
        message.warning(t("{n} van de vacatures zijn opgeslagen. Alleen de niet opgeslagen vacatures blijven in het formulier.", { n: completed.size }));
      }
      const errorMessage = err?.response?.data?.message || err?.response?.data || err?.message || t("Vacature opslaan mislukt.");
      message.error(String(errorMessage));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <WorkspaceLayout title={t("Nieuwe vacature")} subtitle={t("Kies een bestaande opportunity of maak er direct een aan, en voeg één of meer vacatures toe.")}>
      {loading ? <Spin /> : error ? <div className="rw-error-state">{String(error)}</div> : (
        <Form disabled={submitting} form={form} layout="vertical" onFinish={handleSubmit} initialValues={{ opportunity: { currency: context.currency, startDate: dayjs(), endDate: dayjs() } }}>
          {savedOpportunityId ? <Alert type="info" showIcon message={t("De opportunity is al opgeslagen")} description={t("De resterende vacatures worden aan dezelfde opportunity gekoppeld. Eerder opgeslagen vacatures worden niet opnieuw aangemaakt.")} /> : (
          <section className="rw-panel">
            <div className="rw-panel-header compact"><h2>{t("1. Opportunity")}</h2><p>{t("Kies de commerciële kans waaraan je vacatures wilt koppelen.")}</p></div>
            <Radio.Group value={mode} onChange={(event) => setMode(event.target.value)} className="rw-choice-row">
              <Radio.Button value="existing">{t("Bestaande opportunity gebruiken")}</Radio.Button>
              <Radio.Button value="new">{t("Nieuwe opportunity maken")}</Radio.Button>
            </Radio.Group>

            {mode === "existing" ? (
              <Form.Item label={t("Opportunity")} name="opportunityId" rules={[{ required: true, message: t("Kies een opportunity") }]}>
                <Select showSearch optionFilterProp="label" options={options.opportunities} onChange={handleOpportunityChange} placeholder={t("Selecteer een bestaande opportunity")} />
              </Form.Item>
            ) : (
              <div className="rw-form-grid three">
                <Form.Item label={t("Naam")} name={["opportunity", "opportunityName"]} rules={[{ required: true, message: t("Naam is verplicht") }]}><Input /></Form.Item>
                <Form.Item label={t("Startdatum")} name={["opportunity", "startDate"]}><DatePicker className="rw-full" /></Form.Item>
                <Form.Item label={t("Einddatum")} name={["opportunity", "endDate"]}><DatePicker className="rw-full" /></Form.Item>
                <Form.Item label={t("Voorstelbedrag")} name={["opportunity", "proposalAmount"]}><Input /></Form.Item>
                <Form.Item label={t("Valuta")} name={["opportunity", "currency"]}><Select options={options.currencies.length ? options.currencies : [{ value: context.currency, label: context.currency }]} /></Form.Item>
                <Form.Item label={t("Toegewezen aan")} name={["opportunity", "salesUserIds"]}><Select showSearch optionFilterProp="label" options={recruiterOptions(data.salesUsers)} /></Form.Item>
                <Form.Item label={t("Klant")} name={["opportunity", "customerId"]} rules={[{ required: true }]}><Select showSearch optionFilterProp="label" options={options.customers} /></Form.Item>
                <Form.Item label={t("Contactpersoon")} name={["opportunity", "contact"]}><Select showSearch optionFilterProp="label" options={options.contacts} /></Form.Item>
                <Form.Item label={t("Omschrijving")} name={["opportunity", "description"]} className="rw-grid-span-3"><Input.TextArea rows={3} /></Form.Item>
              </div>
            )}
          </section>
          )}

          <section className="rw-panel">
            <div className="rw-panel-header compact">
              <div><h2>{t("2. Vacatures")}</h2><p>{t("Voeg één of meer vacatures toe aan de gekozen opportunity.")}</p></div>
              <Button icon={<PlusOutlined />} onClick={addVacancy}>{t("Vacature toevoegen")}</Button>
            </div>
            <div className="rw-vacancy-stack">
              {vacancies.map((vacancy, index) => {
                const workflowStages = stagesForWorkflow(data.stages, vacancy.recruitmentProcessId);
                const sponsorOptions = opportunityContacts.length ? contactOptions(opportunityContacts) : options.contacts;
                return (
                  <Card key={vacancy._clientKey} title={t("Vacature {n}", { n: index + 1 })} extra={vacancies.length > 1 && <Button danger icon={<DeleteOutlined />} onClick={() => removeVacancy(index)}>{t("Verwijderen")}</Button>} className="rw-sub-card">
                    <div className="rw-form-grid three">
                      <Form.Item label={t("Vacaturetitel")} htmlFor={`${vacancy._clientKey}-title`} required><Input id={`${vacancy._clientKey}-title`} value={vacancy.requirementName} onChange={(e) => updateVacancy(index, "requirementName", e.target.value)} /></Form.Item>
                      <Form.Item label={t("Job-ID")} htmlFor={`${vacancy._clientKey}-job-id`}><Input id={`${vacancy._clientKey}-job-id`} value={vacancy.jobOrder} onChange={(e) => updateVacancy(index, "jobOrder", e.target.value)} /></Form.Item>
                      <Form.Item label={t("Aantal posities")} required><InputNumber min={1} className="rw-full" value={vacancy.number} onChange={(value) => updateVacancy(index, "number", value)} /></Form.Item>
                      <Form.Item label={t("Afdeling")}><Select showSearch optionFilterProp="label" value={vacancy.department} onChange={(value) => updateVacancy(index, "department", value)} options={options.departments} /></Form.Item>
                      <Form.Item label={t("Functie")}><Select showSearch optionFilterProp="label" value={vacancy.role} onChange={(value) => updateVacancy(index, "role", value)} options={options.roles} /></Form.Item>
                      <Form.Item label={t("Workflow")} required><Select showSearch optionFilterProp="label" value={vacancy.recruitmentProcessId} onChange={(value) => updateVacancy(index, "recruitmentProcessId", value)} options={options.workflows} /></Form.Item>
                      <Form.Item label={t("Skills")} className="rw-grid-span-3"><Select mode="multiple" showSearch optionFilterProp="label" value={vacancy.skills} onChange={(value) => updateVacancy(index, "skills", value)} options={options.skills} /></Form.Item>
                      <Form.Item label={t("Contactpersoon klant")}><Select showSearch optionFilterProp="label" value={vacancy.sponserId} onChange={(value) => updateVacancy(index, "sponserId", value)} options={sponsorOptions} /></Form.Item>
                      <Form.Item label={t("Vendor")}><Select mode="multiple" showSearch optionFilterProp="label" value={vacancy.partnerId} onChange={(value) => updateVacancy(index, "partnerId", value)} options={options.partners} /></Form.Item>
                      <Form.Item label={t("Recruiter")}><Select mode="multiple" showSearch optionFilterProp="label" value={vacancy.recruitersId} onChange={(value) => updateVacancy(index, "recruitersId", value)} options={options.recruiters} /></Form.Item>
                      <Form.Item label={t("Ervaring")}><Input value={vacancy.experience} onChange={(e) => updateVacancy(index, "experience", e.target.value)} /></Form.Item>
                      <Form.Item label={t("Type")}><Select value={vacancy.type} onChange={(value) => updateVacancy(index, "type", value)} options={enumOptions(["Permanent", "Contractor"], t)} /></Form.Item>
                      <Form.Item label={t("Werkvoorkeur")}><Select value={vacancy.workPreference} onChange={(value) => updateVacancy(index, "workPreference", value)} options={enumOptions(["Remote", "Hybrid", "Office"], t)} /></Form.Item>
                      <Form.Item label={t("Categorie")}><Select value={vacancy.category} onChange={(value) => updateVacancy(index, "category", value)} options={enumOptions(["White", "Blue"], t)} /></Form.Item>
                      <Form.Item label={t("Sluitdatum")}><DatePicker className="rw-full" value={vacancy.closeByDate} onChange={(value) => updateVacancy(index, "closeByDate", value)} /></Form.Item>
                      <Form.Item label={t("Startdatum")}><DatePicker className="rw-full" value={vacancy.avilableDate} onChange={(value) => updateVacancy(index, "avilableDate", value)} /></Form.Item>
                      <Form.Item label={t("Einddatum")}><DatePicker className="rw-full" value={vacancy.endDate} onChange={(value) => updateVacancy(index, "endDate", value)} /></Form.Item>
                      <Form.Item label={t("Salaris of tarief")}><Input value={vacancy.billing} onChange={(e) => updateVacancy(index, "billing", e.target.value)} /></Form.Item>
                      <Form.Item label={t("Locatie")}><Input value={vacancy.location} onChange={(e) => updateVacancy(index, "location", e.target.value)} /></Form.Item>
                      <Form.Item label={t("Workflowfasen")} className="rw-grid-span-3"><div className="rw-stage-preview">{workflowStages.length ? workflowStages.map((stage) => <span key={stage.stageId}>{stage.name}</span>) : "Geen stages gevonden voor deze workflow"}</div></Form.Item>
                      <Form.Item label={t("Omschrijving")} className="rw-grid-span-3"><Input.TextArea rows={4} value={vacancy.description} onChange={(e) => updateVacancy(index, "description", e.target.value)} /></Form.Item>
                    </div>
                  </Card>
                );
              })}
            </div>
          </section>

          <div className="rw-sticky-actions inline">
            <Button onClick={() => navigate("/recruitment-workspace/vacatures")}>{t("Annuleren")}</Button>
            <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={submitting}>{t("Vacatures opslaan")}</Button>
          </div>
        </Form>
      )}
    </WorkspaceLayout>
  );
}
