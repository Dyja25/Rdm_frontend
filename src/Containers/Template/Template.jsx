import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Alert, Button, Card, Empty, Form, Input, Modal, Space, Spin, Table, message } from 'antd';
import axios from 'axios';
import { base_url } from '../../Config/Auth';
import PageHeader from '../../Components/UI/Patterns/PageHeader';
import 'react-quill/dist/quill.snow.css';
import { tNow } from "../../Language/useT";
const Editor = lazy(() => import('./TemplateEditor'));
function TemplateField(props) { return <Suspense fallback={<Spin />}><Editor {...props} /></Suspense>; }
const headers = () => ({ Authorization: `Bearer ${sessionStorage.getItem('token') || ''}` });
export default function Template() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [form] = Form.useForm();
  const version = useRef(0);
  const savePending = useRef(false);
  const load = useCallback(async () => {
    const current = ++version.current;
    setLoading(true); setError('');
    try {
      const { data } = await axios.get(`${base_url}/email/templates`, { headers: headers(), timeout: 20000 });
      if (!Array.isArray(data) || data.some(row => !row?.templateId)) throw new Error('Invalid response');
      if (current === version.current) setRows(data);
    } catch { if (current === version.current) setError('Templates konden niet worden geladen. Probeer opnieuw.'); }
    finally { if (current === version.current) setLoading(false); }
  }, []);
  useEffect(() => { load(); return () => { version.current += 1; }; }, [load]);
  function open(row) {
    if (savePending.current) return;
    form.resetFields();
    form.setFieldsValue({ subject: '', description: '', template: '', ...row });
    setEditing(row);
  }
  async function save(values) {
    if (!editing || savePending.current) return;
    savePending.current = true;
    setSaving(true);
    try {
      const payload = { ...editing, ...values, subject: values.subject.trim() };
      const response = await axios({ method: editing.templateId ? 'put' : 'post', url: `${base_url}/email/template`, data: payload, headers: headers(), timeout: 20000 });
      if (!response.data?.templateId || (editing.templateId && String(response.data.templateId) !== String(editing.templateId))) {
        throw new Error('Invalid save response');
      }
      setEditing(null); form.resetFields(); message.success('Template opgeslagen.'); await load();
    } catch { message.error('Opslaan is niet gelukt. Je invoer blijft bewaard.'); }
    finally { savePending.current = false; setSaving(false); }
  }
  const columns = [
    { title: 'Onderwerp', dataIndex: 'subject', key: 'subject', render: (value) => value || 'Zonder onderwerp' },
    { title: 'Beschrijving', dataIndex: 'description', key: 'description', responsive: ['md'] },
    { title: 'Actie', key: 'action', width: 120, render: (_, row) => <Button onClick={() => open(row)}>Bewerken</Button> },
  ];
  return <section className="rdm-template-page">
    <PageHeader title={tNow("E-mailtemplates")} subtitle={tNow("Beheer herbruikbare berichten voor je organisatie.")} actions={<Button type="primary" onClick={() => open({})}>Nieuwe template</Button>} />
    {error && <Alert type="error" showIcon message={error} action={<Button onClick={load}>{tNow("Opnieuw proberen")}</Button>} style={{ marginBottom: 16 }} />}
    <Card><Space style={{ marginBottom: 16 }} wrap><Input.Search aria-label={tNow("Templates zoeken")} placeholder={tNow("Zoek op onderwerp")} allowClear value={search} onChange={(event) => setSearch(event.target.value)} /><Button onClick={load} loading={loading}>{tNow("Vernieuwen")}</Button></Space>
      <Table rowKey="templateId" columns={columns} loading={loading} dataSource={rows.filter((row) => `${row.subject || ''} ${row.description || ''}`.toLowerCase().includes(search.toLowerCase()))} pagination={{ pageSize: 10, showSizeChanger: true }} locale={{ emptyText: <Empty description={error ? 'Gegevens niet beschikbaar' : 'Nog geen templates'} /> }} scroll={{ x: 480 }} />
    </Card>
    <Modal className="rdm-template-modal" forceRender title={editing?.templateId ? 'Template bewerken' : 'Nieuwe template'} open={editing !== null} onCancel={() => { if (!savePending.current) setEditing(null); }} closable={!saving} keyboard={!saving} maskClosable={false} width={760} footer={<Space><Button disabled={saving} onClick={() => setEditing(null)}>Annuleren</Button><Button type="primary" loading={saving} onClick={() => form.submit()}>Opslaan</Button></Space>}>
      <p className="rdm-form-intro">Schrijf een herbruikbaar bericht. Een template opslaan verstuurt geen e-mail.</p>
      <Form form={form} layout="vertical" onFinish={save} disabled={saving}>
        <Form.Item name="subject" label={tNow("Onderwerp")} rules={[{ required: true, whitespace: true, message: 'Vul een onderwerp in.' }, { max: 255, message: 'Gebruik maximaal 255 tekens.' }]}><Input maxLength={255} /></Form.Item>
        <Form.Item name="description" label={tNow("Beschrijving")}><Input.TextArea rows={2} /></Form.Item>
        <Form.Item name="template" label={tNow("Bericht")} rules={[{ validator: (_, value) => String(value || '').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim() ? Promise.resolve() : Promise.reject(new Error('Vul een bericht in.')) }]}><TemplateField disabled={saving} /></Form.Item>
      </Form>
    </Modal>
  </section>;
}
