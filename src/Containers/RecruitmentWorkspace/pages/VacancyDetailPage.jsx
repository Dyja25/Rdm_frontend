import { submissionLabels } from "../services/recruitmentData";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Button, Card, DatePicker, Form, Input, InputNumber, Modal, Popconfirm, Select, Spin, Tabs, Tag, message } from "antd";
import { ClockCircleOutlined, EditOutlined, LockOutlined, PlayCircleOutlined, PlusOutlined, ReloadOutlined, UnlockOutlined, UserSwitchOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import WorkspaceLayout from "../components/WorkspaceLayout";
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { buildRequirementUpdatePayload, buildStageUpdatePayload, formatApiError, normalizeArray, normalizeSubmission, rdmRecruitmentApi } from "../services/rdmRecruitmentApi";
import { candidateOptions, contactOptions, departmentOptions, partnerOptions, recruiterOptions, roleOptions, skillOptions, stagesForWorkflow, workflowOptions } from "../services/workspaceUi";
import { enumOptions } from "../services/workspaceUi";
import StageActionModal from "../components/StageActionModal";
import { countSubmissionState, getSubmissionState } from "../services/submissionState";
import { initialSubmissionStage, submitTalentWithNote } from "../services/submissionActions";
import { isVacancyClosed as isClosed, canSubmitToVacancy } from "../services/vacancyState";

import useT from "../../../Language/useT";
const toDate = (value) => {
  const parsed = value ? dayjs(value) : null;
  return parsed?.isValid() ? parsed : null;
};

const toEditValues = (vacancy = {}) => {
  const address = normalizeArray(vacancy.address)[0] || {};
  return {
    requirementName: vacancy.requirementName || vacancy.title || "",
    jobOrder: vacancy.jobOrder || "",
    number: Number(vacancy.number || vacancy.positions || 1),
    department: vacancy.department || vacancy.departmentId,
    role: vacancy.role || vacancy.roleTypeId || vacancy.designationTypeId,
    skills: normalizeArray(vacancy.skills || vacancy.definationId),
    recruitmentProcessId: vacancy.recruitmentProcessId || vacancy.workflowId,
    category: vacancy.category || (vacancy.typeData1 === false ? "Blue" : "White"),
    experience: vacancy.experience || "",
    type: vacancy.type || (vacancy.typeData === false ? "Contractor" : "Permanent"),
    workPreference: vacancy.workPreference || "Hybrid",
    closeByDate: toDate(vacancy.closeByDate),
    avilableDate: toDate(vacancy.avilableDate || vacancy.availableDate),
    endDate: toDate(vacancy.endDate),
    location: vacancy.location || address.city || address.address1 || "",
    addressId: address.addressId || "",
    address1: address.address1 || "",
    address2: address.address2 || "",
    houseNo: address.houseNo || "",
    street: address.street || "",
    town: address.town || "",
    city: address.city || vacancy.location || "",
    state: address.state || "",
    postalCode: address.postalCode || "",
    country: address.country || "",
    description: vacancy.description || "",
    billing: vacancy.billing || vacancy.rate || "",
    currency: vacancy.currency || "EUR",
    sponserId: vacancy.sponserId || vacancy.contactId,
    partnerId: normalizeArray(vacancy.partnerId),
    recruitersId: normalizeArray(vacancy.recruitersId || vacancy.recruiterId),
  };
};

const formatDate = (value) => {
  const date = value ? dayjs(value) : null;
  return date?.isValid() ? date.format("DD-MM-YYYY") : "-";
};


export default function VacancyDetailPage() {
  const t = useT();
  const { vacancyId } = useParams();
  const { data, loading, error, refresh, context } = useRecruitmentWorkspaceData();
  const [submissions, setSubmissions] = useState([]);
  const [loadingSubmissions, setLoadingSubmissions] = useState(false);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [actionRecord, setActionRecord] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [unconfirmedNote, setUnconfirmedNote] = useState("");
  const [submissionWarning, setSubmissionWarning] = useState("");
  const [savingVacancy, setSavingVacancy] = useState(false);
  const [closingVacancy, setClosingVacancy] = useState(false);
  const [jobOrders, setJobOrders] = useState([]);
  const [loadingJobOrders, setLoadingJobOrders] = useState(false);
  const [form] = Form.useForm();
  const [editForm] = Form.useForm();

  const vacancy = useMemo(() => data.requirements.find((item) => String(item.recruitmentId || item.id) === String(vacancyId)), [data.requirements, vacancyId]);
  const stages = useMemo(() => stagesForWorkflow(data.stages, vacancy?.workflowId || vacancy?.recruitmentProcessId), [data.stages, vacancy?.workflowId, vacancy?.recruitmentProcessId]);
  const talentOptions = useMemo(() => candidateOptions(data.candidates), [data.candidates]);
  const editOptions = useMemo(() => ({
    departments: departmentOptions(data.departments),
    roles: roleOptions(data.roles),
    skills: skillOptions(data.skills),
    workflows: workflowOptions(data.publishedWorkflows.length ? data.publishedWorkflows : data.workflows),
    contacts: contactOptions(data.contacts),
    partners: partnerOptions(data.partners),
    recruiters: recruiterOptions(data.recruiters),
    currencies: data.currencies.map((item) => ({ value: item.currencyName || item.currency || item.code, label: item.currencyName || item.currency || item.code })).filter((item) => item.value),
  }), [data]);

  useEffect(() => {
    if (vacancy && editModalOpen) editForm.setFieldsValue(toEditValues(vacancy));
  }, [vacancy, editModalOpen, editForm]);

  useEffect(() => {
    let mounted = true;
    if (!editModalOpen || !vacancy?.opportunityId) {
      setJobOrders([]);
      return () => { mounted = false; };
    }
    setLoadingJobOrders(true);
    rdmRecruitmentApi.fetchJobOrdersByOpportunity(vacancy.opportunityId)
      .then((rows) => { if (mounted) setJobOrders(normalizeArray(rows)); })
      .catch(() => { if (mounted) setJobOrders([]); })
      .finally(() => { if (mounted) setLoadingJobOrders(false); });
    return () => { mounted = false; };
  }, [editModalOpen, vacancy?.opportunityId]);

  const submissionRequest = useRef(0);
  const [submissionError, setSubmissionError] = useState('');
  const fetchSubmissions = useCallback(async () => {
    const request = ++submissionRequest.current;
    setSubmissionError('');
    if (!vacancy?.recruitmentId) { setSubmissions([]); setLoadingSubmissions(false); return; }
    setLoadingSubmissions(true);
    try {
      const raw = await rdmRecruitmentApi.fetchRecruitmentCandidates(vacancy.recruitmentId);
      const lookup = Object.fromEntries(data.candidates.map((candidate) => [candidate.candidateId, candidate]));
      if (request === submissionRequest.current) setSubmissions(raw.map((item) => normalizeSubmission(item, vacancy, lookup)));
    } catch {
      if (request === submissionRequest.current) {
        setSubmissions([]);
        setSubmissionError('Voorgestelde talenten konden niet worden geladen. Vernieuw de gegevens voordat je een nieuwe koppeling maakt.');
      }
    } finally { if (request === submissionRequest.current) setLoadingSubmissions(false); }
  }, [vacancy, data.candidates]);
  useEffect(() => { fetchSubmissions(); return () => { submissionRequest.current += 1; }; }, [fetchSubmissions]);

  const submitTalent = async (values) => {
    if (!canSubmitToVacancy(vacancy) || submitting || closingVacancy || submissionError || loadingSubmissions) return;
    setSubmitting(true);
    try {
      const result = await submitTalentWithNote(rdmRecruitmentApi, values, vacancy, context);
      setSubmissionWarning(result.warning || "");
      setUnconfirmedNote(result.warning ? values.note || "" : "");
      if (result.warning) message.warning(result.warning);
      else message.success(t("Talent is voorgesteld op de vacature."));
      setSubmitModalOpen(false);
      form.resetFields();
      await fetchSubmissions();
      await refresh();
    } catch (err) {
      message.error(formatApiError(err, "Talent voorstellen mislukt."));
    } finally {
      setSubmitting(false);
    }
  };

  const updateStage = async (record, stageId) => {
    try {
      await rdmRecruitmentApi.updateRecruitmentStage(buildStageUpdatePayload(record, stageId, vacancy));
      message.success(t("Fase bijgewerkt."));
      await fetchSubmissions();
    } catch (err) {
      message.error(formatApiError(err, "Stage wijzigen mislukt."));
    }
  };

  const saveVacancy = async (values) => {
    if (!vacancy || savingVacancy || closingVacancy) return;
    const closeByDate = values.closeByDate ? dayjs(values.closeByDate) : null;
    const startDate = values.avilableDate ? dayjs(values.avilableDate) : null;
    const endDate = values.endDate ? dayjs(values.endDate) : null;
    if (closeByDate?.isValid() && startDate?.isValid() && closeByDate.isBefore(startDate, "day")) {
      message.error(t("De sluitdatum mag niet vóór de startdatum liggen."));
      return;
    }
    if (startDate?.isValid() && endDate?.isValid() && endDate.isBefore(startDate, "day")) {
      message.error(t("De einddatum mag niet vóór de startdatum liggen."));
      return;
    }
    const duplicateJobOrder = normalizeArray(jobOrders).some((item) => {
      const jobOrder = typeof item === "string" ? item : item.jobOrder || item.name || item.label;
      const id = typeof item === "object" ? item.recruitmentId || item.requirementId || item.id : undefined;
      return jobOrder && values.jobOrder && String(jobOrder).trim().toLowerCase() === String(values.jobOrder).trim().toLowerCase() && String(id || vacancy.recruitmentId) !== String(vacancy.recruitmentId);
    });
    if (duplicateJobOrder) {
      message.error(t("Dit job-ID bestaat al bij deze opportunity."));
      return;
    }
    setSavingVacancy(true);
    try {
      const payload = buildRequirementUpdatePayload(vacancy, values, context);
      await rdmRecruitmentApi.updateRequirement(payload, context);
      message.success(t("Vacature bijgewerkt."));
      setEditModalOpen(false);
      await refresh();
      await fetchSubmissions();
    } catch (err) {
      message.error(formatApiError(err, "Vacature bijwerken mislukt."));
    } finally {
      setSavingVacancy(false);
    }
  };

  const toggleVacancyClosed = async (close = true) => {
    if (!vacancy?.recruitmentId || closingVacancy || savingVacancy || submitting) return;
    setClosingVacancy(true);
    try {
      if (close) await rdmRecruitmentApi.closeRequirement(vacancy.recruitmentId, { ...vacancy, closeInd: true });
      else await rdmRecruitmentApi.openRequirement(vacancy.recruitmentId, { ...vacancy, closeInd: false });
      message.success(t(close ? "Vacature gesloten." : "Vacature heropend."));
      await refresh();
    } catch (err) {
      message.error(formatApiError(err, t(close ? "Vacature sluiten mislukt." : "Vacature heropenen mislukt.")));
    } finally {
      setClosingVacancy(false);
    }
  };

  const handleActionSaved = async () => {
    await fetchSubmissions();
    await refresh();
  };

  const selectedCount = countSubmissionState(submissions, "selected");
  const onboardingCount = countSubmissionState(submissions, "onboarding");
  const droppedCount = countSubmissionState(submissions, "dropped");
  const activeCount = submissions.length - droppedCount;

  const kanban = (
    <div className="rw-kanban">
      {(stages.length ? stages : [{ stageId: "unknown", name: t("Geen fasen") }]).map((stage) => {
        const items = submissions.filter((item) => String(item.stageId || item.stageName) === String(stage.stageId) || String(item.stageName).toLowerCase() === String(stage.name).toLowerCase());
        return (
          <div className="rw-kanban-column" key={stage.stageId}>
            <div className="rw-kanban-title"><strong>{stage.name}</strong><span>{items.length}</span></div>
            {items.length ? items.map((record) => (
              <Card size="small" key={record.id} className="rw-candidate-card">
                <div className="rw-candidate-card-head">
                  <strong>{record.talentName}</strong>
                  <Tag color={{ dropped: "red", selected: "green", onboarding: "blue", active: "default" }[getSubmissionState(record)]}>
                    {submissionLabels[getSubmissionState(record)]}
                  </Tag>
                </div>
                <small>{record.status || record.stageName || "-"}</small>
                <Select size="small" value={record.stageId || stage.stageId} onChange={(stageId) => updateStage(record, stageId)} options={stages.map((item) => ({ value: item.stageId, label: item.name }))} />
                <div className="rw-card-actions">
                  {record.candidateId ? <Link to={`/recruitment-workspace/talent/${record.candidateId}`}><Button size="small">{t("Dossier")}</Button></Link> : <span className="rw-muted">{t("Geen talent gekoppeld")}</span>}
                  <Button size="small" type="primary" icon={<PlayCircleOutlined />} onClick={() => setActionRecord(record)}>{t("Acties")}</Button>
                </div>
              </Card>
            )) : <div className="rw-kanban-empty">{t("Geen talent in deze fase")}</div>}
          </div>
        );
      })}
    </div>
  );

  return (
    <WorkspaceLayout
      title={vacancy?.title || t("Vacature")}
      subtitle={t("Alles voor deze vacature op één plek: gegevens, talent, workflow en acties.")}
      actions={<><Button icon={<ReloadOutlined />} onClick={() => { refresh(); fetchSubmissions(); }}>{t("Vernieuwen")}</Button><Button icon={<EditOutlined />} onClick={() => setEditModalOpen(true)} disabled={!vacancy}>{t("Wijzigen")}</Button>{isClosed(vacancy) ? <Popconfirm title={t("Vacature heropenen?")} onConfirm={() => toggleVacancyClosed(false)}><Button icon={<UnlockOutlined />} loading={closingVacancy}>{t("Heropenen")}</Button></Popconfirm> : <Popconfirm title={t("Vacature sluiten?")} onConfirm={() => toggleVacancyClosed(true)}><Button danger icon={<LockOutlined />} loading={closingVacancy} disabled={!vacancy}>{t("Sluiten")}</Button></Popconfirm>}<Button type="primary" icon={<PlusOutlined />} onClick={() => setSubmitModalOpen(true)} disabled={!canSubmitToVacancy(vacancy) || closingVacancy || loadingSubmissions || Boolean(submissionError)}>{t("Talent voorstellen")}</Button></>}
    >
      {submissionWarning && <Alert type="warning" showIcon message={t("Voorstel controleren")} description={<><p>{submissionWarning}</p>{unconfirmedNote && <><p>{t("Kopieer deze notitietekst voordat je de pagina verlaat.")}</p><Input.TextArea aria-label={t("Niet bevestigde notitie")} readOnly value={unconfirmedNote} autoSize /></>}</>} />}
      {loading ? <div className="rw-loading-state"><Spin /><span>{t("Vacature laden…")}</span></div> : error ? <div className="rw-error-state"><strong>{t("Vacature kon niet laden")}</strong><span>{String(error)}</span></div> : !vacancy ? <div className="rw-empty-state"><strong>{t("Vacature niet gevonden")}</strong><span>{t("Deze vacature bestaat niet (meer) of je hebt er geen toegang toe.")}</span></div> : (
        <>
          <section className="rw-vacancy-hero">
            <div>
              <div className="rw-vacancy-hero-title">
                <h2>{vacancy.title}</h2>
                <Tag color={isClosed(vacancy) ? "default" : "green"}>{t(isClosed(vacancy) ? "Gesloten" : "Open")}</Tag>
              </div>
              <p>{vacancy.customerName || vacancy.opportunityName || t("Geen klant gekoppeld")}{vacancy.jobOrder ? ` · ${vacancy.jobOrder}` : ""}</p>
              <div className="rw-vacancy-hero-actions">
                <Button type="primary" icon={<PlusOutlined />} onClick={() => setSubmitModalOpen(true)} disabled={!canSubmitToVacancy(vacancy) || closingVacancy || loadingSubmissions || Boolean(submissionError)}>{t("Talent voorstellen")}</Button>
                <Link to="/recruitment-workspace/workflow-board"><Button icon={<UserSwitchOutlined />}>{t("Naar workflowboard")}</Button></Link>
              </div>
            </div>
            <div className="rw-vacancy-hero-metrics">
              <span><strong>{vacancy.positions || 0}</strong><small>{t("Posities")}</small></span>
              <span><strong>{submissions.length}</strong><small>{t("Talent")}</small></span>
              <span><strong>{selectedCount}</strong><small>{t("Geselecteerd")}</small></span>
              <span><strong>{onboardingCount}</strong><small>{t("Onboarding")}</small></span>
            </div>
          </section>

          <section className="rw-detail-grid">
            <div className="rw-panel">
              <div className="rw-panel-header compact">
                <div><h2>{t("Vacaturecontext")}</h2><p>{t("Alles wat je nodig hebt voordat je talent voorstelt.")}</p></div>
              </div>
              <div className="rw-info-grid">
                <span><strong>{t("Opportunity")}</strong>{vacancy.opportunityName || vacancy.opportunityId || "-"}</span>
                <span><strong>{t("Klant")}</strong>{vacancy.customerName || "-"}</span>
                <span><strong>{t("Workflow")}</strong>{vacancy.workflowName || vacancy.workflowId || "-"}</span>
                <span><strong>{t("Posities")}</strong>{vacancy.positions || 0}</span>
                <span><strong>{t("Afdeling")}</strong>{vacancy.department || "-"}</span>
                <span><strong>{t("Functie")}</strong>{vacancy.role || "-"}</span>
                <span><strong>{t("Type")}</strong>{vacancy.type || "-"}</span>
                <span><strong>{t("Werkvorm")}</strong>{vacancy.workPreference || "-"}</span>
                <span><strong>{t("Sluitdatum")}</strong>{formatDate(vacancy.closeByDate)}</span>
              </div>
              <div className="rw-tags">{(vacancy.skills || []).length ? vacancy.skills.map((skill) => <Tag key={String(skill)}>{String(skill)}</Tag>) : <Tag>{t("Geen skills gekoppeld")}</Tag>}</div>
            </div>
            <div className="rw-panel">
              <div className="rw-panel-header compact">
                <div><h3>{t("Workflow")}</h3><p>{vacancy.workflowName || vacancy.workflowId || "Geen workflownaam"}</p></div>
              </div>
              <div className="rw-stage-preview vertical">{stages.length ? stages.map((stage) => <span key={stage.stageId}>{stage.name}</span>) : <span>{t("Geen fasen gevonden")}</span>}</div>
              <div className="rw-vacancy-health">
                <span><ClockCircleOutlined /> Start {formatDate(vacancy.avilableDate || vacancy.availableDate)}</span>
                <span>{activeCount} actief, {droppedCount} dropped</span>
              </div>
            </div>
          </section>

          <section className="rw-panel">
            <Tabs
              items={[
                { key: "overview", label: t("Overzicht"), children: <div><p className="rw-readable-text">{vacancy.description || "Geen omschrijving beschikbaar."}</p><div className="rw-info-grid"><span><strong>{t("Job-ID")}</strong>{vacancy.jobOrder || "-"}</span><span><strong>{t("Ervaring")}</strong>{vacancy.experience || "-"}</span><span><strong>{t("Tarief")}</strong>{vacancy.billing || "-"}</span><span><strong>{t("Sluitdatum")}</strong>{formatDate(vacancy.closeByDate)}</span><span><strong>{t("Locatie")}</strong>{vacancy.location || "-"}</span><span><strong>{t("Categorie")}</strong>{vacancy.category || "-"}</span></div></div> },
                { key: "talents", label: t("Talent ({n})", { n: submissions.length }), children: loadingSubmissions ? <div className="rw-loading-state compact"><Spin /><span>{t("Talent laden…")}</span></div> : submissions.length ? <div className="rw-talent-card-list">{submissions.map((item) => <div className="rw-talent-row-card" key={item.id}><div><strong>{item.talentName}</strong><small>{item.stageName || item.status}</small></div><div className="rw-inline-actions">{item.candidateId && <Link to={`/recruitment-workspace/talent/${item.candidateId}`}><Button size="small">{t("Dossier")}</Button></Link>}<Button size="small" type="primary" onClick={() => setActionRecord(item)}>{t("Acties")}</Button></div></div>)}</div> : <div className="rw-empty-state"><strong>{t("Nog geen talent voorgesteld")}</strong><span>{t("Start met de primaire actie bovenaan om bestaand talent aan deze vacature te koppelen.")}</span><Button type="primary" icon={<PlusOutlined />} onClick={() => setSubmitModalOpen(true)} disabled={!canSubmitToVacancy(vacancy) || closingVacancy || loadingSubmissions || Boolean(submissionError)}>{t("Talent voorstellen")}</Button></div> },
                { key: "workflow", label: t("Workflow"), children: loadingSubmissions ? <Spin /> : kanban },
                { key: "notes", label: t("Activiteit"), children: submissions.length ? submissions.map((item) => <div className="rw-activity-item" key={`note-${item.id}`}><span className="rw-dot" /><div><strong>{item.talentName}</strong><small>{item.stageName || item.status || "Stage"}</small><Button size="small" onClick={() => setActionRecord(item)}>{t("Acties per talent")}</Button></div></div>) : <div className="rw-empty-state"><strong>{t("Nog geen acties mogelijk")}</strong><span>{t("Voorgesteld talent verschijnt hier voor notities, mail en onboarding.")}</span></div> },
                { key: "documents", label: t("Documenten"), children: <div className="rw-empty-state"><strong>{t("Documenten")}</strong><span>{t("Documenten per vacature zijn nog niet beschikbaar in de backend. Cv’s en documenten van talent beheer je in het dossier.")}</span></div> },
              ]}
            />
          </section>
        </>
      )}

      <Modal title={t("Talent voorstellen")} open={submitModalOpen} onCancel={() => { if (!submitting) setSubmitModalOpen(false); }} closable={!submitting} maskClosable={!submitting} footer={null} destroyOnClose>
        <Form form={form} layout="vertical" disabled={submitting} onFinish={submitTalent} initialValues={{ stageId: initialSubmissionStage(stages) }}>
          <Form.Item label={t("Talent")} name="candidateId" rules={[{ required: true, message: t("Kies een talent.") }]}><Select showSearch optionFilterProp="label" options={talentOptions} /></Form.Item>
          <Form.Item label={t("Fase")} name="stageId" rules={[{ required: true, message: t("Kies bewust de eerste workflowfase.") }]}><Select placeholder={t("Kies een fase")} options={stages.map((stage) => ({ value: stage.stageId, label: stage.name }))} /></Form.Item>
          <Form.Item label={t("Notitie")} name="note"><Input.TextArea rows={3} /></Form.Item>
          <Button type="primary" htmlType="submit" loading={submitting}>{t("Voorstellen")}</Button>
        </Form>
      </Modal>

      <Modal className="rdm-modern-modal rdm-vacancy-edit-modal" title={t("Vacature wijzigen")} open={editModalOpen} onCancel={() => { if (!savingVacancy) setEditModalOpen(false); }} closable={!savingVacancy} maskClosable={!savingVacancy} footer={null} destroyOnClose width={980}>
        <Form form={editForm} layout="vertical" disabled={savingVacancy} onFinish={saveVacancy} initialValues={toEditValues(vacancy)}>
          {submissions.length > 0 && (
            <Alert
              className="rw-alert"
              type="warning"
              showIcon
              message={t("Workflow wijzigen is geblokkeerd")}
              description={t("Deze vacature heeft al voorgestelde talenten. Je kunt de workflow daarom niet wijzigen.")}
            />
          )}
          {loadingJobOrders && <Alert className="rw-alert" type="info" showIcon message={t("Job-ID’s worden gecontroleerd…")} />}
          <div className="rw-form-grid three">
            <Form.Item label={t("Vacaturetitel")} name="requirementName" rules={[{ required: true, message: t("Vacaturetitel is verplicht") }]}><Input /></Form.Item>
            <Form.Item label={t("Job-ID")} name="jobOrder"><Input /></Form.Item>
            <Form.Item label={t("Aantal posities")} name="number" rules={[{ required: true, message: t("Aantal posities is verplicht") }]}><InputNumber min={1} className="rw-full" /></Form.Item>
            <Form.Item label={t("Afdeling")} name="department"><Select showSearch optionFilterProp="label" options={editOptions.departments} /></Form.Item>
            <Form.Item label={t("Functie")} name="role"><Select showSearch optionFilterProp="label" options={editOptions.roles} /></Form.Item>
            <Form.Item label={t("Workflow")} name="recruitmentProcessId" rules={[{ required: true, message: t("Workflow is verplicht") }]}><Select showSearch optionFilterProp="label" options={editOptions.workflows} disabled={submissions.length > 0} /></Form.Item>
            <Form.Item label={t("Skills")} name="skills" className="rw-grid-span-3"><Select mode="multiple" showSearch optionFilterProp="label" options={editOptions.skills} /></Form.Item>
            <Form.Item label={t("Contactpersoon klant")} name="sponserId"><Select showSearch optionFilterProp="label" options={editOptions.contacts} /></Form.Item>
            <Form.Item label={t("Vendor")} name="partnerId"><Select mode="multiple" showSearch optionFilterProp="label" options={editOptions.partners} /></Form.Item>
            <Form.Item label={t("Recruiter")} name="recruitersId"><Select mode="multiple" showSearch optionFilterProp="label" options={editOptions.recruiters} /></Form.Item>
            <Form.Item label={t("Ervaring")} name="experience"><Input /></Form.Item>
            <Form.Item label={t("Type")} name="type"><Select options={enumOptions(["Permanent", "Contractor"], t)} /></Form.Item>
            <Form.Item label={t("Werkvoorkeur")} name="workPreference"><Select options={enumOptions(["Remote", "Hybrid", "Office"], t)} /></Form.Item>
            <Form.Item label={t("Categorie")} name="category"><Select options={enumOptions(["White", "Blue"], t)} /></Form.Item>
            <Form.Item label={t("Sluitdatum")} name="closeByDate" rules={[{ required: true, message: t("Sluitdatum is verplicht") }]}><DatePicker className="rw-full" /></Form.Item>
            <Form.Item label={t("Startdatum")} name="avilableDate" rules={[{ required: true, message: t("Startdatum is verplicht") }]}><DatePicker className="rw-full" /></Form.Item>
            <Form.Item label={t("Einddatum")} name="endDate"><DatePicker className="rw-full" /></Form.Item>
            <Form.Item label={t("Valuta")} name="currency" rules={[{ required: true, message: t("Valuta is verplicht") }]}><Select options={editOptions.currencies.length ? editOptions.currencies : [{ value: context.currency, label: context.currency }]} /></Form.Item>
            <Form.Item label={t("Salaris of tarief")} name="billing" rules={[{ required: true, message: t("Salaris of tarief is verplicht") }]}><Input /></Form.Item>
            <Form.Item label={t("Locatie")} name="location"><Input onChange={(event) => editForm.setFieldValue('city', event.target.value)} /></Form.Item>
            <Form.Item label={t("Adresregel 1")} name="address1"><Input /></Form.Item>
            <Form.Item label={t("Adresregel 2")} name="address2"><Input /></Form.Item>
            <Form.Item label={t("Huisnummer")} name="houseNo"><Input /></Form.Item>
            <Form.Item label={t("Straat")} name="street"><Input /></Form.Item>
            <Form.Item label={t("Plaats")} name="city"><Input /></Form.Item>
            <Form.Item label={t("Gemeente")} name="town"><Input /></Form.Item>
            <Form.Item label={t("Provincie")} name="state"><Input /></Form.Item>
            <Form.Item label={t("Postcode")} name="postalCode"><Input /></Form.Item>
            <Form.Item label={t("Land")} name="country"><Input /></Form.Item>
            <Form.Item label={t("Omschrijving")} name="description" className="rw-grid-span-3"><Input.TextArea rows={4} /></Form.Item>
          </div>
          <div className="rw-inline-actions"><Button onClick={() => setEditModalOpen(false)}>{t("Annuleren")}</Button><Button type="primary" htmlType="submit" loading={savingVacancy}>{t("Vacatures opslaan")}</Button></div>
        </Form>
      </Modal>

      <StageActionModal
        open={Boolean(actionRecord)}
        record={actionRecord}
        vacancy={vacancy}
        context={context}
        onClose={() => setActionRecord(null)}
        onSaved={handleActionSaved}
      />
    </WorkspaceLayout>
  );
}
