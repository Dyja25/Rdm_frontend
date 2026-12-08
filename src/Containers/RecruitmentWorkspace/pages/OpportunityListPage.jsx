import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button, DatePicker, Empty, Form, Input, InputNumber, Modal, Select, Spin, Table, Tag, message } from "antd";
import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import WorkspaceLayout from "../components/WorkspaceLayout";
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { getEntityId, rdmRecruitmentApi, extractCreatedId, formatApiError } from "../services/rdmRecruitmentApi";

import useT from "../../../Language/useT";
export default function OpportunityListPage() {
  const t = useT();
  const { data, loading, error, context, refresh } = useRecruitmentWorkspaceData();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form] = Form.useForm();
  const save = async values => {
    if (saving) return;
    setSaving(true);
    try {
      const result = await rdmRecruitmentApi.createOpportunity(values, context);
      if (!extractCreatedId(result, ["opportunityId"])) throw new Error("De server heeft geen opportunity-ID bevestigd. Controleer het overzicht voor je opnieuw opslaat.");
      setOpen(false); form.resetFields(); message.success("Opportunity aangemaakt."); await refresh();
    } catch (err) { message.error(formatApiError(err)); }
    finally { setSaving(false); }
  };
  const opportunities = useMemo(() => {
    const needle = query.toLowerCase();
    return data.opportunities.filter((item) => `${item.name || ""} ${item.customerName || ""}`.toLowerCase().includes(needle));
  }, [data.opportunities, query]);

  const columns = [
    { title: t("Opportunity"), dataIndex: "name", render: (text, record) => <Link to={`/recruitment-workspace/opportunities/${getEntityId(record, ["opportunityId", "id"])}`}>{text || "Opportunity"}</Link> },
    { title: t("Klant"), dataIndex: "customerName", render: (value, row) => value || data.customers.find(customer => String(customer.customerId) === String(row.customerId))?.name || "-" },
    { title: t("Bedrag"), dataIndex: "proposalAmount", render: (value, record) => value ? `${record.currency || ""} ${value}` : "-" },
    { title: t("Status"), dataIndex: "status", render: (value) => <Tag>{value || "Open"}</Tag> },
  ];

  return (
    <WorkspaceLayout title={t("Opportunities")} subtitle={t("Beheer commerciële kansen en hun vacatures.")} actions={<Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>Nieuwe opportunity</Button>}>
      <p className="rdm-form-intro">Een opportunity is een commerciële aanvraag van een klant. Je kunt er daarna één of meer vacatures aan koppelen.</p>
      <section className="rw-panel">
        <Input className="rw-search-input" prefix={<SearchOutlined />} placeholder={t("Zoek opportunity")} value={query} onChange={(event) => setQuery(event.target.value)} />
        {loading ? <Spin /> : error ? <div className="rw-error-state">{String(error)}</div> : opportunities.length ? <Table rowKey={(record) => getEntityId(record, ["opportunityId", "id"])} columns={columns} dataSource={opportunities} pagination={{ pageSize: 10 }} /> : <Empty description={t("Geen opportunities gevonden")} />}
      </section>
      <Modal className="rdm-modern-modal" title="Nieuwe opportunity" open={open} width={760} footer={null} closable={!saving} maskClosable={false} onCancel={() => { if (!saving) setOpen(false); }}>
        <Form form={form} layout="vertical" disabled={saving} onFinish={save} initialValues={{ currency: context.currency || "EUR" }}>
          <div className="rw-form-grid two">
            <Form.Item label="Naam" name="opportunityName" rules={[{ required: true, whitespace: true, message: "Vul een naam in." }]}><Input /></Form.Item>
            <Form.Item label="Klant" name="customerId" rules={[{ required: true, message: "Kies een klant." }]}><Select showSearch optionFilterProp="label" options={data.customers.map(item => ({ value: getEntityId(item, ["customerId"]), label: item.name }))} /></Form.Item>
            <Form.Item label="Startdatum" name="startDate" rules={[{ required: true, message: "Kies een startdatum." }]}><DatePicker format="DD-MM-YYYY" className="rw-full" /></Form.Item>
            <Form.Item label="Einddatum" name="endDate" dependencies={["startDate"]} rules={[{ required: true, message: "Kies een einddatum." }, ({ getFieldValue }) => ({ validator: (_, value) => !value || !getFieldValue("startDate") || !value.isBefore(getFieldValue("startDate"), "day") ? Promise.resolve() : Promise.reject(new Error("De einddatum moet op of na de startdatum liggen.")) })]}><DatePicker format="DD-MM-YYYY" className="rw-full" /></Form.Item>
            <Form.Item label="Verwachte waarde" name="proposalAmount"><InputNumber min={0} precision={2} className="rw-full" /></Form.Item>
            <Form.Item label="Valuta" name="currency"><Select options={["EUR", "USD", "GBP", "INR"].map(value => ({ value, label: value }))} /></Form.Item>
          </div>
          <Form.Item label="Omschrijving" name="description"><Input.TextArea rows={4} /></Form.Item>
          <div className="rdm-form-footer"><Button disabled={saving} onClick={() => setOpen(false)}>Annuleren</Button><Button type="primary" htmlType="submit" loading={saving}>Opportunity aanmaken</Button></div>
        </Form>
      </Modal>
    </WorkspaceLayout>
  );
}
