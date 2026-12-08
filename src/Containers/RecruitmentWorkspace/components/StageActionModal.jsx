import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Alert, Button, DatePicker, Divider, Form, Input, Modal, Select, Space, Tag, Tooltip, message } from "antd";
import dayjs from "dayjs";
import { saveStageNoteVerified } from "../services/submissionActions";
import { asBoolean } from '../services/recruitmentData';
import useT from "../../../Language/useT";
import {
  buildOnboardingPayload,
  buildStageMailPayload,
  buildStageNotePayload,
  buildStatusPayload,
  formatApiError,
  hasRequiredStageIdentity,
  rdmRecruitmentApi,
} from "../services/rdmRecruitmentApi";

const STATUS_OPTIONS = [
  { value: "approve", label: "Selecteren" },
  { value: "reject", label: "Afwijzen" },
  { value: "clear", label: "Selectie resetten" },
];

const currentStatusLabels = (record = {}) => {
  const labels = [];
  if (record.approveInd) labels.push({ color: "green", label: "Geselecteerd" });
  if (record.rejectInd) labels.push({ color: "red", label: "Afgewezen" });
  if (record.onboardInd) labels.push({ color: "blue", label: "Onboarding" });
  if (record.stageName) labels.push({ color: "default", label: record.stageName });
  return labels.length ? labels : [{ color: "default", label: record.status || "Geen status" }];
};

export default function StageActionModal({ open, record, vacancy, context, onClose, onSaved }) {
  const t = useT();
  const [form] = Form.useForm();
  const [saving, setSaving] = useState(false);
  const [notes, setNotes] = useState([]);
  const [notesLoading, setNotesLoading] = useState(false);
  const [notesError, setNotesError] = useState('');
  const [actionError, setActionError] = useState('');
  const notesRequest = useRef(0);

  const profileId = record?.profileId || record?.recruitmentProfileId;
  const onboardDate = record?.onboardDate;
  const hasIdentity = useMemo(() => hasRequiredStageIdentity(record, vacancy), [record, vacancy]);
  const hasCandidate = Boolean(record?.candidateId || record?.contactId);
  const canStartOnboarding = asBoolean(record?.approveInd) && !asBoolean(record?.rejectInd) && !asBoolean(record?.onboardInd) && hasIdentity && hasCandidate;

  const loadNotes = useCallback(async () => {
    const request = ++notesRequest.current;
    if (!profileId) {
      setNotes([]);
      setNotesError('');
      setNotesLoading(false);
      return;
    }
    setNotesLoading(true);
    setNotesError('');
    try {
      const result = await rdmRecruitmentApi.fetchStageNotes(profileId);
      if (request === notesRequest.current) setNotes(result);
    } catch (error) {
      if (request === notesRequest.current) {
        setNotes([]);
        setNotesError(formatApiError(error, 'Notities konden niet worden geladen. Probeer opnieuw.'));
      }
    } finally {
      if (request === notesRequest.current) setNotesLoading(false);
    }
  }, [profileId]);

  useEffect(() => {
    if (!open) return;
    setActionError('');
    setNotes([]);
    form.resetFields();
    form.setFieldsValue({ onboardDate: onboardDate ? dayjs(onboardDate) : dayjs() });
    loadNotes();
    return () => { notesRequest.current += 1; };
  }, [open, onboardDate, form, loadNotes]);

  const ensureIdentity = () => {
    if (hasIdentity) return true;
    message.error(t("Dit profiel is onvolledig. Vernieuw de gegevens en probeer opnieuw."));
    return false;
  };

  const runAction = async (action, values = {}) => {
    if (!record || saving || !ensureIdentity()) return;
    setActionError('');
    setSaving(true);
    try {
      if (action === "note") {
        if (!values.note?.trim()) {
          message.warning(t("Vul eerst een notitie in."));
          return;
        }
        await saveStageNoteVerified(rdmRecruitmentApi, buildStageNotePayload(record, values.note.trim(), context));
        message.success(t("Notitie toegevoegd."));
        form.setFieldValue("note", "");
        await loadNotes();
      }

      if (action === "status") {
        if (!values.statusType) {
          message.warning(t("Kies eerst een statusactie."));
          return;
        }
        await rdmRecruitmentApi.updateRecruitmentStatus(buildStatusPayload(record, values.statusType, vacancy));
        message.success(t("Status bijgewerkt."));
        await onSaved?.();
        onClose?.();
      }

      if (action === "mail") {
        if (!record.stageId) {
          message.warning(t("Dit talent staat nog niet in een fase. Kies eerst een fase."));
          return;
        }
        await rdmRecruitmentApi.sendStageMail(buildStageMailPayload(record, values.mailBody, context));
        message.success(t("E-mail verstuurd."));
        await onSaved?.();
        onClose?.();
      }

      if (action === "onboarding") {
        if (!values.onboardDate?.isValid?.()) throw new Error('Kies een geldige onboardingdatum.');
        if (!canStartOnboarding) {
          message.warning(t("Bevestig eerst de selectie voordat je onboarding start."));
          return;
        }
        await rdmRecruitmentApi.startOnboarding(buildOnboardingPayload(record, values));
        message.success(t("Onboarding gestart."));
        await onSaved?.();
        onClose?.();
      }
    } catch (error) {
      const text = formatApiError(error, "Stageactie mislukt.");
      setActionError(text);
      message.error(text);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      title={record ? t("Acties voor {name}", { name: record.talentName || t("Talent") }) : t("Acties")}
      open={open}
      onCancel={() => { if (!saving) onClose?.(); }}
      closable={!saving}
      maskClosable={!saving}
      footer={null}
      destroyOnClose
      width={780}
    >
      {record && (
        <div className="rw-stage-action-summary">
          <strong>{record.talentName || t("Talent")}</strong>
          <span>{record.vacancyTitle || vacancy?.title || t("Vacature")}</span>
          <div>
            {currentStatusLabels(record).map((item) => <Tag key={item.label} color={item.color}>{t(item.label)}</Tag>)}
          </div>
        </div>
      )}

      {!hasIdentity && (
        <Alert
          type="error"
          showIcon
          className="rw-alert"
          message={t("Actie niet beschikbaar")}
          description={t("Dit profiel mist een geldige koppeling. Vernieuw de vacaturegegevens om opnieuw te proberen.")}
        />
      )}

      {actionError && <Alert type="error" showIcon message={t("Actie niet afgerond")} description={actionError} style={{ marginBottom: 16 }} />}
      {!hasCandidate && <Alert type="warning" showIcon message={t("Koppeling met talent ontbreekt")} description={t("Status, e-mail en onboarding zijn niet beschikbaar tot dit profiel aan talent is gekoppeld.")} style={{ marginBottom: 16 }} />}
      <Form form={form} layout="vertical" disabled={saving}>
        <Form.Item label={t("Notitie")} name="note">
          <Input.TextArea rows={3} placeholder={t("Interne notitie bij deze fase")} />
        </Form.Item>
        <Button loading={saving} disabled={!hasIdentity} onClick={() => runAction("note", form.getFieldsValue())}>{t("Notitie toevoegen")}</Button>

        <Divider />
        <p>{t("Selecteren en afwijzen kunnen automatisch een e-mail aan het talent versturen.")}</p>
        <Form.Item label={t("Selectie en status")} name="statusType">
          <Select allowClear options={STATUS_OPTIONS.map((option) => ({ ...option, label: t(option.label) }))} placeholder={t("Kies statusactie")} />
        </Form.Item>
        <Button loading={saving} disabled={!hasIdentity || !hasCandidate} onClick={() => runAction("status", form.getFieldsValue())}>{t("Status bijwerken")}</Button>

        <Divider />
        <p>{t("Verstuur het e-mailtemplate dat voor deze workflowfase is ingesteld.")}</p>
        <Button loading={saving} disabled={!hasIdentity || !hasCandidate || !record?.stageId} onClick={() => runAction("mail", form.getFieldsValue())}>{t("Fasemail versturen")}</Button>

        <Divider />
        <Form.Item label={t("Onboardingdatum")} name="onboardDate" extra={t("Bevestig eerst de selectie om onboarding te kunnen starten.")}>
          <DatePicker style={{ width: "100%" }} />
        </Form.Item>
        <Space wrap>
          <Button type="primary" loading={saving} disabled={!canStartOnboarding} onClick={() => runAction("onboarding", form.getFieldsValue())}>{t("Onboarding starten")}</Button>
          <Tooltip title={t("‘Gestart’ zetten is nog niet beschikbaar: de backend heeft hier geen bevestigde functie voor.")}>
            <Button disabled>{t("Gestart zetten")}</Button>
          </Tooltip>
        </Space>
      </Form>

      <Divider />
      <div className="rw-stage-notes-list">
        <strong>{t("Notities bij deze fase")}</strong>
        {notesLoading ? <small>{t("Notities laden…")}</small> : notesError ? <Alert type="error" showIcon message={t("Notities niet geladen")} description={notesError} action={<Button size="small" onClick={loadNotes}>{t("Opnieuw proberen")}</Button>} /> : notes.length ? notes.map((note, index) => (
          <div className="rw-activity-item" key={note.recruitmentStageNoteId || note.noteId || index}>
            <span className="rw-dot" />
            <div>
              <span>{note.notes || note.note || note.description || t("Notitie")}</span>
              <small>{note.reviewer || note.createdBy || ""} {note.creationDate || note.createdAt || ""}</small>
            </div>
          </div>
        )) : <small>{t("Geen notities gevonden.")}</small>}
      </div>
    </Modal>
  );
}
