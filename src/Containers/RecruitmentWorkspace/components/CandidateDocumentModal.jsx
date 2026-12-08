import { useState } from 'react';
import PropTypes from 'prop-types';
import { Alert, Button, Form, Input, Modal, Select, Upload } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { rdmRecruitmentApi, uploadDocumentFile, formatApiError } from '../services/rdmRecruitmentApi';
import { saveCandidateDocumentVerified } from '../services/candidateDocumentSave';

import useT from "../../../Language/useT";
export default function CandidateDocumentModal({ candidateId, documentTypes, onCancel, onSaved }) {
  const t = useT();
  const [form] = Form.useForm();
  const [file, setFile] = useState(null);
  const [documentId, setDocumentId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  async function save(values) {
    if (saving) return;
    setSaving(true); setError('');
    try {
      await saveCandidateDocumentVerified({ upload: uploadDocumentFile, list: rdmRecruitmentApi.fetchCandidateDocuments, link: rdmRecruitmentApi.uploadCandidateDocument }, { file, documentId, candidateId, values, onUploaded: setDocumentId });
      onSaved();
    } catch (err) {
      const fallback = err?.code === 'ECONNABORTED'
        ? 'De documentdienst reageert niet op tijd. Je invoer blijft bewaard. Controleer eerst de documentlijst voordat je opnieuw uploadt; het bestand kan al ontvangen zijn.'
        : err?.response?.status === 401 ? 'Je sessie is verlopen. Log opnieuw in voordat je het document opslaat.' : 'Document opslaan mislukt. Je invoer blijft bewaard.';
      setError(formatApiError(err, fallback)?.trim() || fallback);
    }
    finally { setSaving(false); }
  }
  return <Modal className="rw-dossier-modal" title={t("Document toevoegen")} open onCancel={onCancel} closable={!saving} maskClosable={false} keyboard={!saving} footer={null} width={640}>
    <Form form={form} layout="vertical" onFinish={save} disabled={saving}>
      {error && <Alert type="error" showIcon message={t("Document nog niet opgeslagen")} description={error} style={{ marginBottom: 16 }} />}
      {documentId && error && <Alert type="info" showIcon message={t("Uploadantwoord ontvangen")} description={t("De server gaf een bestandsreferentie terug. Opslag en koppeling zijn nog niet bevestigd. Controleer de documentlijst voordat je opnieuw probeert.")} style={{ marginBottom: 16 }} />}
      <Form.Item label={t("Bestand")} required>
        <Upload maxCount={1} disabled={saving || Boolean(documentId)} fileList={file ? [{ uid: 'selected', name: file.name, status: 'done' }] : []} beforeUpload={selected => {
          if (selected.size > 10 * 1024 * 1024) { setError('Kies een bestand van maximaal 10 MB.'); return Upload.LIST_IGNORE; }
          setFile(selected); setError('');
          if (!form.getFieldValue('documentTitle')) form.setFieldValue('documentTitle', selected.name);
          return false;
        }} onRemove={() => { setFile(null); return true; }}>
          <Button icon={<UploadOutlined />} disabled={saving || Boolean(documentId)}>{t("Bestand kiezen")}</Button>
        </Upload>
        <p className="rw-upload-help">{t("Een cv of ander document van maximaal 10 MB. Het bestand wordt bij opslaan geüpload.")}</p>
      </Form.Item>
      <Form.Item name="documentTitle" label={t("Naam")} rules={[{ required: true, whitespace: true, message: 'Vul een documentnaam in.' }]}><Input /></Form.Item>
      <Form.Item name="documentTypeId" label={t("Documenttype")}><Select allowClear options={documentTypes} placeholder={documentTypes.length ? 'Kies een documenttype' : 'Geen documenttypen beschikbaar'} /></Form.Item>
      <Form.Item name="documentDescription" label={t("Omschrijving")}><Input.TextArea rows={3} /></Form.Item>
      <div className="rw-modal-actions"><Button onClick={onCancel} disabled={saving}>{t("Annuleren")}</Button><Button type="primary" htmlType="submit" loading={saving} disabled={!file && !documentId}>{t("Document opslaan")}</Button></div>
    </Form>
  </Modal>;
}
CandidateDocumentModal.propTypes = { candidateId: PropTypes.string.isRequired, documentTypes: PropTypes.array.isRequired, onCancel: PropTypes.func.isRequired, onSaved: PropTypes.func.isRequired };
