import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { noteText } from '../../../Helpers/noteText';
import { Link, useParams } from "react-router-dom";
import dayjs from "dayjs";
import {
  Button,
  DatePicker,
  Empty,
  Form,
  Input,
  Modal,
  Alert,
  Popconfirm,
  Select,
  Space,
  Spin,
  Switch,
  Table,
  Tag,
  message,
} from "antd";
import {
  ArrowLeftOutlined,
  DeleteOutlined,
  DownloadOutlined,
  EditOutlined,
  PlusOutlined,
  ReloadOutlined,
  SaveOutlined,
} from "@ant-design/icons";
import WorkspaceLayout from "../components/WorkspaceLayout";
import ProfileHeader from "../components/ProfileHeader";
import CandidateDocumentModal from '../components/CandidateDocumentModal';
import { normalizeModalInitialValues } from "../services/dossierFormValues";
import DossierTabs from '../../../Components/UI/Patterns/DossierTabs';
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { authenticatedDownload } from '../../../Components/Utils/authenticatedDownload';
import useT from "../../../Language/useT";
import {
  buildOptions,
  formatApiError,
  getEntityId,
  getEntityName,
  normalizeArray,
  rdmRecruitmentApi,
} from "../services/rdmRecruitmentApi";

const cleanDateValue = (value) => {
  if (!value) return undefined;
  const parsed = dayjs(value);
  return parsed.isValid() ? parsed.format("YYYY-MM-DD") : value;
};

const apiDate = (value) => {
  if (!value) return undefined;
  const parsed = dayjs(value);
  return parsed.isValid() ? parsed.toISOString() : value;
};

const safeText = (value) => value || "-";

const rowId = (record, keys) => getEntityId(record, keys) || record?.documentId || record?.id || JSON.stringify(record);

const documentName = (item) => item.documentTitle || item.documentName || item.fileName || item.name || "Document";

function CandidateSubRecordModal({ type, record, open, onCancel, onSubmit, saving, roles, documentTypes, currencies, documents, educationTypes }) {
  const t = useT();
  const [form] = Form.useForm();

  useEffect(() => {
    if (open) {
      form.resetFields();
      form.setFieldsValue(normalizeModalInitialValues(type, record));
    }
  }, [open, type, record, form]);

  const titleMap = {
    education: t(record ? "Opleiding wijzigen" : "Opleiding toevoegen"),
    employment: t(record ? "Werkervaring wijzigen" : "Werkervaring toevoegen"),
    training: t(record ? "Training wijzigen" : "Training toevoegen"),
    bank: t(record ? "Bankgegevens wijzigen" : "Bankgegevens toevoegen"),
  };

  const documentFields = type !== "bank" ? (
    <div className="rw-form-grid two">
      <Form.Item label={t("Gekoppeld document")} name="documentId">
        <Select allowClear showSearch optionFilterProp="label" options={documents} placeholder={t("Kies een document uit dit dossier")} notFoundContent="Voeg eerst een document toe via Documenten/CV" />
      </Form.Item>
      <Form.Item label={t("Documenttype")} name="documentTypeId">
        <Select allowClear showSearch optionFilterProp="label" options={documentTypes} />
      </Form.Item>
    </div>
  ) : null;

  return (
    <Modal className="rw-dossier-modal" title={titleMap[type] || t("Onderdeel")} open={open} onCancel={saving ? undefined : onCancel} closable={!saving} keyboard={!saving} maskClosable={false} footer={null} destroyOnClose width={720}>
      <Form form={form} layout="vertical" onFinish={onSubmit} disabled={saving}>
        {type === "education" && (
          <>
            <div className="rw-form-grid two">
              <Form.Item label={t("Opleidingstype")} name="educationTypeId" rules={[{ required: true, message: t("Kies een opleidingstype") }]}>
                <Select allowClear showSearch optionFilterProp="label" options={educationTypes} placeholder={t("Kies een opleidingstype")} notFoundContent="Geen opleidingstypen beschikbaar. Vraag de beheerder deze toe te voegen." />
              </Form.Item>
              <Form.Item label={t("Opleiding")} name="courseName" rules={[{ required: true, whitespace: true, message: t("Vul de opleiding in") }]}>
                <Input />
              </Form.Item>
              <Form.Item label={t("Opleidingsvorm")} name="courseType">
                <Select options={[{value: 'Full Time', label: 'Voltijd'}, {value: 'Part Time', label: 'Deeltijd'}, {value: 'Distance', label: 'Afstandsonderwijs'}]} />
              </Form.Item>
              <Form.Item label={t("Specialisatie")} name="specialization" rules={[{ required: true, whitespace: true, message: t("Vul de specialisatie in") }]}>
                <Input />
              </Form.Item>
              <Form.Item label={t("Onderwijsinstelling")} name="university">
                <Input />
              </Form.Item>
              <Form.Item label={t("Behaald resultaat")} name="marksSecured">
                <Input />
              </Form.Item>
              <Form.Item label={t("Jaar van afronding")} name="yearOfPassing">
                <DatePicker className="rw-full" picker="year" />
              </Form.Item>
            </div>
            {documentFields}
          </>
        )}

        {type === "employment" && (
          <>
            <div className="rw-form-grid two">
              <Form.Item label={t("Werkgever")} name="companyName" rules={[{ required: true, whitespace: true, message: t("Vul de werkgever in") }]}>
                <Input />
              </Form.Item>
              <Form.Item label={t("Functie")} name="designationTypeId">
                <Select allowClear showSearch optionFilterProp="label" options={roles} />
              </Form.Item>
              <Form.Item label={t("Startdatum")} name="startDate" rules={[{ required: true, message: t("Startdatum is verplicht") }]}>
                <DatePicker className="rw-full" />
              </Form.Item>
              <Form.Item label={t("Einddatum")} name="endDate" rules={[{ required: true, message: t("Einddatum is verplicht") }]}>
                <DatePicker className="rw-full" />
              </Form.Item>
              <Form.Item label={t("Salaris")} name="salary">
                <Input />
              </Form.Item>
              <Form.Item label={t("Salarisperiode")} name="salaryType">
                <Select allowClear options={[{value: 'Hour', label: 'Per uur'}, {value: 'Day', label: 'Per dag'}, {value: 'Month', label: 'Per maand'}, {value: 'Year', label: 'Per jaar'}]} />
              </Form.Item>
              <Form.Item label={t("Valuta")} name="currency">
                <Select allowClear showSearch optionFilterProp="label" options={currencies} />
              </Form.Item>
              <Form.Item className="rw-grid-span-2" label={t("Omschrijving")} name="description">
                <Input.TextArea rows={3} />
              </Form.Item>
            </div>
            {documentFields}
          </>
        )}

        {type === "training" && (
          <>
            <div className="rw-form-grid two">
              <Form.Item label={t("Training")} name="courseName" rules={[{ required: true, whitespace: true, message: t("Vul de training in") }]}>
                <Input />
              </Form.Item>
              <Form.Item label={t("Organisatie of opleider")} name="organization">
                <Input />
              </Form.Item>
              <Form.Item label={t("Resultaat")} name="grade">
                <Input />
              </Form.Item>
              <Form.Item label={t("Startdatum")} name="startDate" rules={[{ required: true, message: t("Startdatum is verplicht") }]}>
                <DatePicker className="rw-full" />
              </Form.Item>
              <Form.Item label={t("Einddatum")} name="endDate" rules={[{ required: true, message: t("Einddatum is verplicht") }]}>
                <DatePicker className="rw-full" />
              </Form.Item>
            </div>
            {documentFields}
          </>
        )}

        {type === "bank" && (
          <div className="rw-form-grid two">
            <Form.Item label={t("Rekeninghouder")} name="accountHolderName">
              <Input />
            </Form.Item>
            <Form.Item label={t("Rekeningnummer")} name="accountNo">
              <Input />
            </Form.Item>
            <Form.Item label={t("SWIFT-/IFSC-code")} name="ifscCode">
              <Input />
            </Form.Item>
            <Form.Item label={t("Vestiging")} name="branchName">
              <Input />
            </Form.Item>
            <Form.Item label={t("Banknaam")} name="bankName" rules={[{ required: true, message: t("Bank is verplicht") }]}>
              <Input />
            </Form.Item>
            <Form.Item label={t("Standaardrekening")} name="bank" valuePropName="checked">
              <Switch checkedChildren="Ja" unCheckedChildren="Nee" />
            </Form.Item>
          </div>
        )}

        <div className="rw-modal-actions">
          <Button onClick={onCancel}>{t("Annuleren")}</Button>
          <Button type="primary" htmlType="submit" loading={saving}>{t("Opslaan")}</Button>
        </div>
      </Form>
    </Modal>
  );
}


function CandidateActivityModal({ open, onCancel, onSubmit, saving, form, taskTypes, eventTypes }) {
  const t = useT();
  const kind = Form.useWatch("kind", form) || "task";

  useEffect(() => {
    if (open) {
      form.resetFields();
      form.setFieldsValue({
        kind: "task",
        taskStatus: "To Start",
        priority: "High",
        callType: "Outbound",
        startDate: dayjs(),
        endDate: dayjs().add(1, "hour"),
      });
    }
  }, [open, form]);

  return (
    <Modal className="rw-dossier-modal" title={t("Activiteit toevoegen")} open={open} onCancel={saving ? undefined : onCancel} closable={!saving} keyboard={!saving} maskClosable={false} footer={null} destroyOnClose width={720}>
      <Form form={form} layout="vertical" onFinish={onSubmit} disabled={saving}>
        <div className="rw-form-grid two">
          <Form.Item label={t("Type activiteit")} name="kind" rules={[{ required: true, message: t("Type is verplicht") }]}>
            <Select options={[{ value: "task", label: t("Taak") }, { value: "event", label: t("Afspraak") }, { value: "call", label: t("Gesprek") }]} />
          </Form.Item>
          {kind === "task" && (
            <Form.Item label={t("Taaktype")} name="taskTypeId">
              <Select allowClear showSearch optionFilterProp="label" options={taskTypes} placeholder={t("Optioneel")} />
            </Form.Item>
          )}
          {kind === "event" && (
            <Form.Item label={t("Afspraaktype")} name="eventTypeId">
              <Select allowClear showSearch optionFilterProp="label" options={eventTypes} placeholder={t("Optioneel")} />
            </Form.Item>
          )}
          {kind === "call" && (
            <Form.Item label={t("Gesprekstype")} name="callType">
              <Select options={[{value: 'Outbound', label: 'Uitgaand'}, {value: 'Inbound', label: 'Inkomend'}, {value: 'Conference', label: 'Groepsgesprek'}]} />
            </Form.Item>
          )}
          <Form.Item label={kind === "event" ? "Onderwerp" : kind === "call" ? "Doel" : "Taaknaam"} name="title" rules={[{ required: true, message: t("Titel/doel is verplicht") }]}>
            <Input />
          </Form.Item>
          {kind === "task" && (
            <>
              <Form.Item label={t("Status")} name="taskStatus">
                <Select options={[{value: 'To Start', label: 'Nog te starten'}, {value: 'In Progress', label: 'In uitvoering'}, {value: 'Completed', label: 'Afgerond'}]} />
              </Form.Item>
              <Form.Item label={t("Prioriteit")} name="priority">
                <Select options={[{value: 'High', label: 'Hoog'}, {value: 'Medium', label: 'Normaal'}, {value: 'Low', label: 'Laag'}]} />
              </Form.Item>
            </>
          )}
          <Form.Item label={t("Start")} name="startDate" rules={[{ required: true, message: t("Start is verplicht") }]}>
            <DatePicker className="rw-full" showTime />
          </Form.Item>
          <Form.Item label={t("Einde")} name="endDate" rules={[{ required: true, message: t("Einde is verplicht") }]}>
            <DatePicker className="rw-full" showTime />
          </Form.Item>
          <Form.Item className="rw-grid-span-2" label={t("Omschrijving")} name="description">
            <Input.TextArea rows={3} />
          </Form.Item>
        </div>
        <div className="rw-modal-actions">
          <Button onClick={onCancel}>{t("Annuleren")}</Button>
          <Button type="primary" htmlType="submit" loading={saving}>{t("Opslaan")}</Button>
        </div>
      </Form>
    </Modal>
  );
}

export default function TalentDetailPage() {
  const t = useT();
  const { talentId } = useParams();
  const { data, loading, error, context, refresh } = useRecruitmentWorkspaceData();
  const [talent, setTalent] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(true);
  const detailRequest = useRef(0);
  const [detailErrors, setDetailErrors] = useState([]);
  const [detail, setDetail] = useState({ documents: [], skills: [], notes: [], education: [], employment: [], training: [], bank: [], activity: [], recruitments: [] });
  const [modalState, setModalState] = useState({ type: null, record: null });
  const [form] = Form.useForm();
  const [noteForm] = Form.useForm();
  const [skillForm] = Form.useForm();
  const [activityForm] = Form.useForm();
  const [activityModalOpen, setActivityModalOpen] = useState(false);
  const [documentModalOpen, setDocumentModalOpen] = useState(false);

  const departmentOptions = useMemo(() => buildOptions(data.departments, ["departmentId", "id"], (item) => item.departmentName || getEntityName(item)), [data.departments]);
  const roleOptions = useMemo(() => buildOptions(data.roles, ["roleTypeId", "designationTypeId", "id"], (item) => item.roleType || item.designationType || getEntityName(item)), [data.roles]);
  const employmentRoleOptions = useMemo(() => buildOptions(data.designations, ["designationTypeId", "id"], (item) => item.designationType || getEntityName(item)), [data.designations]);
  const skillOptions = useMemo(() => normalizeArray(data.skills).map((item) => {
    const name = getEntityName(item);
    return { value: item.name || item.definationName || name, label: name };
  }), [data.skills]);
  const currencyOptions = useMemo(() => normalizeArray(data.currencies).map((item) => ({ value: item.currency || item.name || item.code || item, label: item.currency || item.name || item.code || String(item) })), [data.currencies]);
  const documentTypeOptions = useMemo(() => buildOptions(data.documentTypes, ["documentTypeId", "id"], (item) => item.documentTypeName || getEntityName(item)), [data.documentTypes]);
  const taskTypeOptions = useMemo(() => buildOptions(data.taskTypes, ["taskTypeId", "id"], (item) => item.taskType || getEntityName(item)), [data.taskTypes]);
  const eventTypeOptions = useMemo(() => buildOptions(data.eventTypes, ["eventTypeId", "id"], (item) => item.eventType || getEntityName(item)), [data.eventTypes]);

  const loadDetail = useCallback(async () => {
    const request = ++detailRequest.current;
    setLoadingDetail(true);
    const failures = [];
    const loadSection = async (label, request) => { try { return await request(); } catch { failures.push(label); return []; } };
    const candidate = data.candidates.find((item) => String(getEntityId(item, ["candidateId", "id"])) === String(talentId));
    if (candidate) setTalent(candidate);
    try {
      const latest = await rdmRecruitmentApi.fetchCandidateById(talentId);
      if (request !== detailRequest.current) return;
      setTalent(latest ? {
        ...candidate,
        ...latest,
        email: latest.email || latest.emailId || candidate?.email || candidate?.emailId,
        emailId: latest.emailId || latest.email || candidate?.emailId || candidate?.email,
      } : candidate || null);
    } catch (_) {
      if (request !== detailRequest.current) return;
      failures.push("Profielgegevens");
      setTalent(candidate || null);
    }

    const [documents, skills, notes, education, employment, training, bank, activity, recruitments] = await Promise.all([
      loadSection("Documenten", () => rdmRecruitmentApi.fetchCandidateDocuments(talentId)),
      loadSection("Vaardigheden", () => rdmRecruitmentApi.fetchCandidateSkills(talentId)),
      loadSection("Notities", () => rdmRecruitmentApi.fetchCandidateNotes(talentId)),
      loadSection("Opleiding", () => rdmRecruitmentApi.fetchCandidateEducation(talentId)),
      loadSection("Werkervaring", () => rdmRecruitmentApi.fetchCandidateEmployment(talentId)),
      loadSection("Training", () => rdmRecruitmentApi.fetchCandidateTraining(talentId)),
      loadSection("Bankgegevens", () => rdmRecruitmentApi.fetchCandidateBank(talentId)),
      loadSection("Activiteiten", () => rdmRecruitmentApi.fetchCandidateActivity(talentId)),
      loadSection("Voorstellen", () => rdmRecruitmentApi.fetchCandidateDossierRecruitments(talentId)),
    ]);
    if (request !== detailRequest.current) return;
    if (recruitments.some(item => item.stageLoadError)) failures.push('Fase van voorstellen');
    setDetailErrors(failures);
    setDetail({ documents, skills, notes, education, employment, training, bank, activity, recruitments });
    setLoadingDetail(false);
  }, [talentId, data.candidates]);

  useEffect(() => { loadDetail(); return () => { detailRequest.current += 1; }; }, [loadDetail]);

  useEffect(() => {
    if (!talent) return;
    form.setFieldsValue({
      firstName: talent.firstName,
      middleName: talent.middleName,
      lastName: talent.lastName,
      emailId: talent.emailId || talent.email,
      phoneNumber: talent.phoneNumber || talent.phone,
      mobileNumber: talent.mobileNumber || talent.phone,
      roleTypeId: talent.roleTypeId || talent.role,
      departmentId: talent.departmentId,
      availableDate: talent.availableDate ? dayjs(talent.availableDate) : null,
      billing: talent.billing || talent.expectation,
      currency: talent.currency || "EUR",
      workpreference: talent.workpreference || talent.workPreference,
      skills: normalizeArray(talent.skills || talent.definationId),
      linkedin_public_url: talent.linkedin_public_url || talent.linkedin,
      notes: talent.notes,
    });
  }, [talent, form]);

  const relatedSubmissions = useMemo(() => {
    const id = String(talent?.candidateId || talent?.id || talentId);
    const embedded = data.requirements.flatMap((vacancy) => (vacancy.submissions || [])
      .filter((submission) => String(submission.candidateId || "") === id)
      .map((submission) => ({ ...submission, vacancy })));
    if (embedded.length) return embedded;
    return normalizeArray(detail.recruitments).map((submission) => ({
      ...submission,
      vacancy: data.requirements.find((vacancy) => String(vacancy.recruitmentId) === String(submission.recruitmentId)),
    }));
  }, [data.requirements, detail.recruitments, talent, talentId]);

  const saveTalent = async (values) => {
    setSaving(true);
    try {
      await rdmRecruitmentApi.updateCandidate(talentId, {
        ...talent,
        ...values,
        availableDate: values.availableDate ? values.availableDate.toISOString() : talent?.availableDate,
        email: values.emailId,
        phone: values.phoneNumber,
      }, context);
      message.success(t("Talent bijgewerkt."));
      await refresh();
      await loadDetail();
    } catch (error) {
      message.error(formatApiError(error, "Talent bijwerken mislukt."));
    } finally {
      setSaving(false);
    }
  };

  const addNote = async (values) => {
    setSaving(true);
    try {
      await rdmRecruitmentApi.addCandidateNote({ candidateId: talentId, userId: context.userId, notes: values.notes, note: values.notes });
      message.success(t("Notitie toegevoegd."));
      noteForm.resetFields();
      await loadDetail();
    } catch (error) {
      message.error(formatApiError(error, "Notitie toevoegen mislukt."));
    } finally {
      setSaving(false);
    }
  };

  const addActivity = async (values) => {
    if (!context.userId) return message.warning(t("Je gebruikersgegevens ontbreken. Log opnieuw in voordat je activiteiten toevoegt."));
    setSaving(true);
    try {
      await rdmRecruitmentApi.addCandidateActivity(values.kind, values, { userId: context.userId, candidateId: talentId });
      message.success(t("Activiteit toegevoegd."));
      activityForm.resetFields();
      setActivityModalOpen(false);
      await loadDetail();
    } catch (error) {
      message.error(formatApiError(error, "Activiteit toevoegen mislukt."));
    } finally {
      setSaving(false);
    }
  };

  const addTalentSkill = async (values) => {
    const selected = data.skills.find((item) => String(item.name || item.skillName || item.definationName) === String(values.skillName));
    const name = values.skillName || selected?.name || selected?.skillName || selected?.definationName;
    if (!name) return message.warning(t("Kies of vul een skill in."));
    setSaving(true);
    try {
      await rdmRecruitmentApi.addCandidateSkill({ candidateId: talentId, skillName: name, definationName: name }, { ...context, candidateId: talentId });
      message.success(t("Skill toegevoegd aan talent."));
      skillForm.resetFields();
      await loadDetail();
      await refresh();
    } catch (error) {
      message.error(formatApiError(error, "Skill toevoegen mislukt."));
    } finally {
      setSaving(false);
    }
  };

  const deleteTalentSkill = async (record) => {
    const skillId = getEntityId(record, ["skillSetDetailsId", "skillId", "id"]);
    if (!skillId) return message.warning(t("Deze skill kon niet worden gevonden. Vernieuw het dossier en probeer opnieuw."));
    setSaving(true);
    try {
      await rdmRecruitmentApi.deleteCandidateSkill(skillId);
      message.success(t("Skill verwijderd van talent."));
      await loadDetail();
      await refresh();
    } catch (error) {
      message.error(formatApiError(error, "Skill verwijderen mislukt."));
    } finally {
      setSaving(false);
    }
  };

  const saveSubRecord = async (values) => {
    const { type, record } = modalState;
    const editing = Boolean(record);
    const payload = {
      ...record,
      ...values,
      candidateId: talentId,
      userId: context.userId,
      bank: type === "bank" ? (values.bank ? "true" : "false") : values.bank,
      yearOfPassing: values.yearOfPassing ? values.yearOfPassing.format("YYYY") : values.yearOfPassing,
      startDate: apiDate(values.startDate),
      endDate: apiDate(values.endDate),
    };
    setSaving(true);
    try {
      if (type === "education") await (editing ? rdmRecruitmentApi.updateCandidateEducation(payload) : rdmRecruitmentApi.addCandidateEducation(payload));
      if (type === "employment") await (editing ? rdmRecruitmentApi.updateCandidateEmployment(payload) : rdmRecruitmentApi.addCandidateEmployment(payload));
      if (type === "training") await (editing ? rdmRecruitmentApi.updateCandidateTraining(payload) : rdmRecruitmentApi.addCandidateTraining(payload));
      if (type === "bank") await (editing ? rdmRecruitmentApi.updateCandidateBank(payload) : rdmRecruitmentApi.addCandidateBank(payload));
      message.success(t("Onderdeel opgeslagen."));
      setModalState({ type: null, record: null });
      await loadDetail();
    } catch (error) {
      message.error(formatApiError(error, "Opslaan mislukt."));
    } finally {
      setSaving(false);
    }
  };

  const deleteSubRecord = async (type, record) => {
    const idMap = {
      education: ["id", "educationId", "candidateEducationDetailsId"],
      employment: ["id", "employmentId", "candidateEmploymentHistoryId"],
      training: ["id", "trainingId", "candidateTrainingId"],
      bank: ["id", "bankDetailsId"],
    };
    const id = getEntityId(record, idMap[type]);
    if (!id) return message.warning(t("Dit onderdeel kon niet worden gevonden. Vernieuw het dossier en probeer opnieuw."));
    setSaving(true);
    try {
      if (type === "education") await rdmRecruitmentApi.deleteCandidateEducation(id);
      if (type === "employment") await rdmRecruitmentApi.deleteCandidateEmployment(id);
      if (type === "training") await rdmRecruitmentApi.deleteCandidateTraining(id);
      if (type === "bank") await rdmRecruitmentApi.deleteCandidateBank(id);
      message.success(t("Onderdeel verwijderd."));
      await loadDetail();
    } catch (error) {
      message.error(formatApiError(error, "Verwijderen mislukt. Mogelijk ondersteunt de oude RDM-backend dit onderdeel niet."));
    } finally {
      setSaving(false);
    }
  };

  const actionColumn = (type) => ({
    title: t("Acties"),
    width: 120,
    render: (_, record) => (
      <Space>
        <Button aria-label={t("Onderdeel bewerken")} title={t("Bewerken")} size="small" icon={<EditOutlined />} onClick={() => setModalState({ type, record })} />
        <Popconfirm title={t("Verwijderen?")} onConfirm={() => deleteSubRecord(type, record)}>
          <Button aria-label={t("Onderdeel verwijderen")} title={t("Verwijderen")} size="small" danger icon={<DeleteOutlined />} />
        </Popconfirm>
      </Space>
    ),
  });

  const tableProps = { size: "middle", pagination: false, className: "rw-data-table", scroll: { x: 640 }, locale: { emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={t("Nog geen gegevens toegevoegd")} /> } };

  const documentColumns = [
    { title: t("Datum"), dataIndex: "creationDate", render: (value) => cleanDateValue(value) || "-" },
    { title: t("Naam"), render: (_, record) => documentName(record) },
    { title: t("Type"), dataIndex: "documentContentType", render: (value, record) => value || record.documentType || record.documentTypeName || "-" },
    { title: t("Toegevoegd door"), dataIndex: "uploadedBy", render: safeText },
    {
      title: t("Acties"),
      width: 140,
      render: (_, record) => {
        const documentId = getEntityId(record, ["documentId", "id"]);
        return (
          <Space>
              {documentId ? <Button size="small" icon={<DownloadOutlined />} onClick={async () => {
                try { await authenticatedDownload(rdmRecruitmentApi.getDocumentDownloadUrl(documentId), documentName(record)); }
                catch (error) { message.error(error.message || 'Document downloaden mislukt.'); }
              }}>{t("Downloaden")}</Button> : <Tag>{t("Alleen in RDM")}</Tag>}
          </Space>
        );
      },
    },
  ];

  const skillColumns = [
    { title: t("Vaardigheid"), render: (_, record) => record.skillName || record.name || record.definationName || "-" },
    {
      title: t("Acties"),
      width: 120,
      render: (_, record) => (
        <Popconfirm title={t("Vaardigheid verwijderen van talent?")} okText={t("Verwijderen")} cancelText={t("Annuleren")} onConfirm={() => deleteTalentSkill(record)}>
          <Button size="small" danger icon={<DeleteOutlined />} disabled={saving}>{t("Verwijderen")}</Button>
        </Popconfirm>
      ),
    },
  ];

  const tabItems = [
    {
      key: "overview",
      label: t("Overzicht"),
      children: (
        <Form form={form} layout="vertical" disabled={loadingDetail || saving || detailErrors.includes('Profielgegevens')} onFinish={saveTalent} initialValues={{ emailId: talent?.email || talent?.emailId }}>
          <div className="rw-form-grid three">
            <Form.Item label={t("Voornaam")} name="firstName" rules={[{ required: true, message: t("Voornaam is verplicht") }]}><Input /></Form.Item>
            <Form.Item label={t("Tussenvoegsel")} name="middleName"><Input /></Form.Item>
            <Form.Item label={t("Achternaam")} name="lastName" rules={[{ required: true, message: t("Achternaam is verplicht") }]}><Input /></Form.Item>
            <Form.Item label={t("E-mail")} name="emailId" rules={[{ required: true, message: t("E-mail is verplicht.") }, { type: "email", message: t("Vul een geldig e-mailadres in.") }]}><Input /></Form.Item>
            <Form.Item label={t("Telefoon")} name="phoneNumber"><Input /></Form.Item>
            <Form.Item label={t("Mobiel")} name="mobileNumber"><Input /></Form.Item>
            <Form.Item label={t("Afdeling")} name="departmentId"><Select allowClear showSearch optionFilterProp="label" options={departmentOptions} /></Form.Item>
            <Form.Item label={t("Functie")} name="roleTypeId"><Select allowClear showSearch optionFilterProp="label" options={roleOptions} /></Form.Item>
            <Form.Item label={t("Skills")} name="skills"><Select mode="multiple" allowClear showSearch optionFilterProp="label" options={skillOptions} /></Form.Item>
            <Form.Item label={t("Beschikbaar vanaf")} name="availableDate"><DatePicker className="rw-full" /></Form.Item>
            <Form.Item label={t("Gewenst tarief")} name="billing"><Input /></Form.Item>
            <Form.Item label={t("Valuta")} name="currency"><Select allowClear showSearch optionFilterProp="label" options={currencyOptions} /></Form.Item>
            <Form.Item label={t("Werkvoorkeur")} name="workpreference"><Select allowClear options={["Remote", "Hybrid", "Office"].map((value) => ({ value, label: value }))} /></Form.Item>
            <Form.Item label={t("LinkedIn")} name="linkedin_public_url"><Input /></Form.Item>
            <Form.Item className="rw-grid-span-3" label={t("Notities")} name="notes"><Input.TextArea rows={3} /></Form.Item>
          </div>
          <Button type="primary" htmlType="submit" loading={saving} icon={<SaveOutlined />}>{t("Profiel opslaan")}</Button>
        </Form>
      ),
    },
    {
      key: "skills",
      label: t("Skills"),
      children: (
        <section className="rw-panel compact">
          <div className="rw-panel-header"><h2>{t("Vaardigheden")}</h2><p>{t("Voeg vaardigheden toe aan dit talent of verwijder verouderde vaardigheden.")}</p></div>
          <Form form={skillForm} layout="inline" onFinish={addTalentSkill} className="rw-inline-form" disabled={saving}>
            <Form.Item label={t("Vaardigheid")} name="skillName" rules={[{ required: true, message: t("Kies een vaardigheid") }]}>
              <Select
                showSearch
                allowClear
                optionFilterProp="label"
                options={skillOptions}
                placeholder={t("Kies een vaardigheid")}
                style={{ minWidth: 260 }}
              />
            </Form.Item>
            <Button type="primary" htmlType="submit" icon={<PlusOutlined />} loading={saving}>{t("Toevoegen")}</Button>
          </Form>
          <Table {...tableProps} rowKey={(record) => getEntityId(record, ["skillSetDetailsId", "skillId", "id"]) || record.skillName} columns={skillColumns} dataSource={detail.skills} />
        </section>
      ),
    },
    {
      key: "documents",
      label: t("Documenten/CV"),
      children: (
        <>
          <div className="rw-tab-toolbar"><Button type="primary" icon={<PlusOutlined />} onClick={() => setDocumentModalOpen(true)}>{t("Document toevoegen")}</Button></div>
          <Table {...tableProps} scroll={{ x: 640 }} rowKey={(r) => rowId(r, ["documentId", "id", "fileId"])} dataSource={detail.documents} columns={documentColumns} locale={{ emptyText: <Empty description={t("Nog geen documenten gekoppeld")} /> }} />
        </>
      ),
    },
    {
      key: "education",
      label: t("Opleiding"),
      children: (
        <>
          <div className="rw-tab-toolbar"><Button icon={<PlusOutlined />} onClick={() => setModalState({ type: "education", record: null })}>{t("Opleiding toevoegen")}</Button></div>
          <Table {...tableProps} rowKey={(r) => rowId(r, ["id", "educationId", "candidateEducationDetailsId"])} dataSource={detail.education} columns={[
            { title: t("Opleidingstype"), dataIndex: "educationType", render: (v, r) => v || r.educationTypeId || "-" },
            { title: t("Opleiding"), dataIndex: "courseName", render: safeText },
            { title: t("Type"), dataIndex: "courseType", render: safeText },
            { title: t("Specialisatie"), dataIndex: "specialization", render: safeText },
            { title: t("Instelling"), dataIndex: "university", render: safeText },
            { title: t("Jaar"), dataIndex: "yearOfPassing", render: safeText },
            actionColumn("education"),
          ]} />
        </>
      ),
    },
    {
      key: "employment",
      label: t("Werkervaring"),
      children: (
        <>
          <div className="rw-tab-toolbar"><Button icon={<PlusOutlined />} onClick={() => setModalState({ type: "employment", record: null })}>{t("Werkervaring toevoegen")}</Button></div>
          <Table {...tableProps} rowKey={(r) => rowId(r, ["id", "employmentId", "candidateEmploymentHistoryId"])} dataSource={detail.employment} columns={[
            { title: t("Werkgever"), dataIndex: "companyName", render: (v, r) => v || r.company || "-" },
            { title: t("Functie"), dataIndex: "designationType", render: (v, r) => v || r.designation || r.designationTypeId || "-" },
            { title: t("Start"), dataIndex: "startDate", render: cleanDateValue },
            { title: t("Einde"), dataIndex: "endDate", render: cleanDateValue },
            { title: t("Salaris"), render: (_, r) => [r.salary, r.currency].filter(Boolean).join(" ") || "-" },
            actionColumn("employment"),
          ]} />
        </>
      ),
    },
    {
      key: "training",
      label: t("Training"),
      children: (
        <>
          <div className="rw-tab-toolbar"><Button icon={<PlusOutlined />} onClick={() => setModalState({ type: "training", record: null })}>{t("Training toevoegen")}</Button></div>
          <Table {...tableProps} rowKey={(r) => rowId(r, ["id", "trainingId", "candidateTrainingId"])} dataSource={detail.training} columns={[
            { title: t("Opleiding"), dataIndex: "courseName", render: (v, r) => v || r.trainingName || "-" },
            { title: t("Organisatie"), dataIndex: "organization", render: safeText },
            { title: t("Resultaat"), dataIndex: "grade", render: safeText },
            { title: t("Start"), dataIndex: "startDate", render: cleanDateValue },
            { title: t("Einde"), dataIndex: "endDate", render: cleanDateValue },
            actionColumn("training"),
          ]} />
        </>
      ),
    },
    {
      key: "bank",
      label: t("Bankgegevens"),
      children: (
        <>
          <div className="rw-warning-state rw-sensitive-note"><strong>{t("Let op:")}</strong><span>{t("Bankgegevens zijn administratief/gevoelig. Gebruik alleen wanneer je rechten hebt om deze data te beheren.")}</span></div>
          <div className="rw-tab-toolbar"><Button icon={<PlusOutlined />} onClick={() => setModalState({ type: "bank", record: null })}>{t("Bankgegevens toevoegen")}</Button></div>
          <Table {...tableProps} rowKey={(r) => rowId(r, ["id", "bankDetailsId"])} dataSource={detail.bank} columns={[
            { title: t("Rekeninghouder"), dataIndex: "accountHolderName", render: safeText },
            { title: t("Bank"), dataIndex: "bankName", render: safeText },
            { title: t("Vestiging"), dataIndex: "branchName", render: safeText },
            { title: t("Rekeningnummer"), dataIndex: "accountNo", render: safeText },
            { title: t("SWIFT/IFSC"), dataIndex: "ifscCode", render: safeText },
            actionColumn("bank"),
          ]} />
        </>
      ),
    },
    {
      key: "notes",
      label: t("Notities"),
      children: (
        <>
          <Form form={noteForm} layout="vertical" onFinish={addNote} disabled={saving}>
            <Form.Item label={t("Nieuwe notitie")} name="notes" rules={[{ required: true, whitespace: true, message: t("Vul een notitie in") }]}><Input.TextArea rows={3} /></Form.Item>
            <Button type="primary" htmlType="submit" loading={saving}>{t("Notitie opslaan")}</Button>
          </Form>
          <Table {...tableProps} rowKey={(r, i) => getEntityId(r, ["noteId", "id"]) || i} dataSource={detail.notes} columns={[
            { title: t("Notitie"), render: (_, r) => <span style={{ whiteSpace: 'pre-wrap' }}>{noteText(r.notes || r.note || '-')}</span> },
            { title: t("Datum"), dataIndex: "creationDate", render: cleanDateValue },
          ]} />
        </>
      ),
    },
    {
      key: "activity",
      label: t("Activiteiten"),
      children: (
        <>
          <div className="rw-tab-toolbar">
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setActivityModalOpen(true)}>{t("Activiteit toevoegen")}</Button>
          </div>
          <Table {...tableProps} rowKey={(r, i) => getEntityId(r, ["activityId", "taskId", "eventId", "callId", "id"]) || i} dataSource={detail.activity} columns={[
            { title: t("Type"), render: (_, r) => r.activityType || r.taskType || r.eventType || r.callType || "Activiteiten" },
            { title: t("Titel"), render: (_, r) => r.title || r.taskName || r.eventSubject || r.callPurpose || "-" },
            { title: t("Omschrijving"), render: (_, r) => r.description || r.notes || r.eventDescription || r.callDescription || "-" },
            { title: t("Status"), render: (_, r) => r.status || r.taskStatus || "-" },
            { title: t("Datum"), render: (_, r) => cleanDateValue(r.creationDate || r.startDate || r.callDate) || "-" },
          ]} locale={{ emptyText: <Empty description={t("Nog geen activiteiten gevonden")} /> }} />
        </>
      ),
    },
    { key: "recruitment", label: t("Voorgestelde vacatures"), children: relatedSubmissions.length ? relatedSubmissions.map((item) => <div className="rw-activity-item" key={`${item.vacancy?.recruitmentId}-${item.profileId || item.stageId}`}><span className="rw-dot" /><div><strong>{item.vacancy?.title || "Vacature"}</strong><small>{item.stageName || item.status || "Stage onbekend"}</small>{item.vacancy?.recruitmentId && <Link to={`/recruitment-workspace/vacatures/${item.vacancy.recruitmentId}`}>{t("Open vacature")}</Link>}</div></div>) : <Empty description={t("Nog geen gekoppelde vacatures gevonden")} /> },
  ];

  return (
    <WorkspaceLayout
      title={t("Talentdossier")}
      subtitle={t("Beheer het profiel, de documenten en de voortgang van dit talent.")}
      actions={<><Link to="/recruitment-workspace/talent"><Button icon={<ArrowLeftOutlined />}>{t("Terug naar talenten")}</Button></Link><Button icon={<ReloadOutlined />} onClick={loadDetail}>{t("Vernieuwen")}</Button></>}
    >
      {detailErrors.length > 0 && <Alert type="warning" showIcon message={t("Niet alle gegevens konden worden geladen")} description={t("{parts}. Probeer opnieuw met Vernieuwen.", { parts: detailErrors.join(", ") })} style={{ marginBottom: 16 }} />}
      {loading && !talent ? <Spin /> : error ? <div className="rw-error-state">{String(error)}</div> : !talent ? <Empty description={t("Talent niet gevonden")} /> : (
        <>
          <ProfileHeader
            tone="green"
            round
            name={talent.fullName || t("Talent")}
            subtitle={[talent.role || talent.roleType, talent.location || talent.city].filter(Boolean).join(" · ") || t("Geen rol ingevuld")}
            badges={[
              talent.availableDate && { label: dayjs(talent.availableDate).isAfter(dayjs(), "day") ? t("Beschikbaar vanaf {date}", { date: cleanDateValue(talent.availableDate) }) : t("Direct beschikbaar"), tone: dayjs(talent.availableDate).isAfter(dayjs(), "day") ? "" : "green" },
              relatedSubmissions.length > 0 && { label: t(relatedSubmissions.length === 1 ? "1 voorstel" : "{n} voorstellen", { n: relatedSubmissions.length }), tone: "orange" },
            ]}
            facts={[
              { label: t("E-mail"), value: talent.email || talent.emailId },
              { label: t("Telefoon"), value: talent.phone || talent.phoneNumber || talent.mobileNumber },
              { label: t("Beschikbaar vanaf"), value: cleanDateValue(talent.availableDate) },
              { label: t("Skills"), value: normalizeArray(talent.skills || talent.definationId).slice(0, 4).map(String).join(", ") },
            ]}
            actions={<>
              <Button onClick={() => setDocumentModalOpen(true)} icon={<PlusOutlined />}>{t("Document toevoegen")}</Button>
              <Button type="primary" onClick={() => setActivityModalOpen(true)} icon={<PlusOutlined />}>{t("Activiteit toevoegen")}</Button>
            </>}
          />
          <section className="rw-panel rw-dossier-panel"><DossierTabs items={tabItems} label={t("Talentdossier")} /></section>
        </>
      )}

      <CandidateSubRecordModal
        type={modalState.type}
        record={modalState.record}
        open={Boolean(modalState.type)}
        onCancel={() => setModalState({ type: null, record: null })}
        onSubmit={saveSubRecord}
        saving={saving}
        roles={employmentRoleOptions}
        documentTypes={documentTypeOptions}
        currencies={currencyOptions}
        documents={detail.documents.map(item => ({ value: item.documentId || item.id, label: documentName(item) })).filter(item => item.value)}
        educationTypes={buildOptions(data.educationTypes, ['educationTypeId', 'id'], item => item.educationType || getEntityName(item))}
      />

      {documentModalOpen && <CandidateDocumentModal candidateId={talentId} documentTypes={documentTypeOptions} onCancel={() => setDocumentModalOpen(false)} onSaved={() => { setDocumentModalOpen(false); message.success(t("Document opgeslagen en gekoppeld.")); loadDetail(); }} />}

      <CandidateActivityModal
        open={activityModalOpen}
        onCancel={() => setActivityModalOpen(false)}
        onSubmit={addActivity}
        saving={saving}
        form={activityForm}
        taskTypes={taskTypeOptions}
        eventTypes={eventTypeOptions}
      />

    </WorkspaceLayout>
  );
}
