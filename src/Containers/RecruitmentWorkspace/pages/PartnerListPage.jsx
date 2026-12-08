import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Empty, Form, Input, Modal, Select, Spin, Table, Tag, message } from "antd";
import { BankOutlined, PlusOutlined, SearchOutlined } from "@ant-design/icons";
import WorkspaceLayout from "../components/WorkspaceLayout";
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { formatApiError, getEntityId, rdmRecruitmentApi } from "../services/rdmRecruitmentApi";

import useT from "../../../Language/useT";
const partnerToForm = (partner = {}) => {
  const address = Array.isArray(partner.address) && partner.address.length ? partner.address[0] : {};
  return {
    partnerName: partner.partnerName || partner.vendorName || partner.name || "",
    url: partner.url || partner.website || "",
    email: partner.email || partner.emailId || "",
    phoneNo: partner.phoneNo || partner.phoneNumber || partner.phone || "",
    sectorId: partner.sectorId || "",
    taxRegistrationNumber: partner.taxRegistrationNumber || "",
    businessRegistrationNumber: partner.businessRegistrationNumber || "",
    bankName: partner.bankName || "",
    accountNumber: partner.accountNumber || "",
    country: partner.country || address.country || "",
    status: String(partner.status ?? "true"),
    address1: address.address1 || partner.address1 || "",
    city: address.city || partner.city || "",
    notes: partner.notes || "",
  };
};

function PartnerFormModal({ open, onClose, editing, context, refresh, sectors = [] }) {
  const t = useT();
  const [form] = Form.useForm();
  const [saving, setSaving] = useState(false);

  React.useEffect(() => {
    if (open) form.setFieldsValue(partnerToForm(editing || {}));
  }, [open, editing, form]);

  const submit = async (values) => {
    if (saving) return;
    setSaving(true);
    try {
      const partnerId = getEntityId(editing, ["partnerId", "vendorId", "id"]);
      if (editing && partnerId) await rdmRecruitmentApi.updatePartner(partnerId, values, context);
      else await rdmRecruitmentApi.createPartner(values, context);
      message.success(t(editing ? "Vendor bijgewerkt." : "Vendor aangemaakt."));
      onClose();
      await refresh();
    } catch (error) {
      message.error(formatApiError(error, t(editing ? "Vendor bijwerken mislukt." : "Vendor aanmaken mislukt.")));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal className="rdm-modern-modal" title={t(editing ? "Vendor wijzigen" : "Vendor toevoegen")} open={open} closable={!saving} maskClosable={false} onCancel={() => { if (!saving) onClose(); }} footer={null} destroyOnClose width={820}>
      <Form form={form} disabled={saving} layout="vertical" onFinish={submit}>
        <div className="rw-form-grid two">
          <Form.Item label={t("Naam")} name="partnerName" rules={[{ required: true, message: t("Naam is verplicht.") }]}><Input /></Form.Item>
          <Form.Item label={t("Website")} name="url"><Input /></Form.Item>
          <Form.Item label={t("E-mail")} name="email" rules={[{ type: "email", message: t("Vul een geldig e-mailadres in.") }]}><Input /></Form.Item>
          <Form.Item label={t("Telefoon")} name="phoneNo"><Input /></Form.Item>
          <Form.Item label={t("Sector")} name="sectorId"><Select allowClear showSearch optionFilterProp="label" placeholder={t("Kies een sector")} options={sectors.map(item => ({ value: getEntityId(item, ["sectorId"]), label: item.sectorName || item.name || item.sectorType }))} /></Form.Item>
          <Form.Item label={t("Status")} name="status"><Select options={[{ value: "true", label: t("Actief") }, { value: "false", label: t("Inactief") }]} /></Form.Item>
          <Form.Item label={t("Btw-nummer")} name="taxRegistrationNumber"><Input /></Form.Item>
          <Form.Item label={t("KvK-nummer")} name="businessRegistrationNumber"><Input /></Form.Item>
          <Form.Item label={t("Bank")} name="bankName"><Input /></Form.Item>
          <Form.Item label={t("Rekeningnummer")} name="accountNumber"><Input /></Form.Item>
          <Form.Item label={t("Adres")} name="address1"><Input /></Form.Item>
          <Form.Item label={t("Plaats")} name="city"><Input /></Form.Item>
          <Form.Item label={t("Land")} name="country"><Input /></Form.Item>
        </div>
        <Form.Item label={t("Notities")} name="notes"><Input.TextArea rows={3} /></Form.Item>
        <div className="rdm-form-footer">
          <Button disabled={saving} onClick={onClose}>{t("Annuleren")}</Button>
          <Button type="primary" htmlType="submit" loading={saving}>{t("Vendor opslaan")}</Button>
        </div>
      </Form>
    </Modal>
  );
}

export default function PartnerListPage() {
  const t = useT();
  const { data, loading, error, refresh, context } = useRecruitmentWorkspaceData();
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const partners = useMemo(() => {
    const needle = query.toLowerCase();
    return (data.partners || []).filter((partner) => `${partner.name || partner.partnerName || ""} ${partner.email || ""} ${partner.phone || ""}`.toLowerCase().includes(needle));
  }, [data.partners, query]);

  const openCreate = () => { setEditing(null); setModalOpen(true); };
  const openEdit = (record) => { setEditing(record); setModalOpen(true); };

  const columns = [
    { title: t("Vendor"), render: (_, record) => <Link to={`/recruitment-workspace/vendors/${getEntityId(record, ["partnerId", "vendorId", "id"])}`}>{record.name || record.partnerName || "Vendor"}</Link> },
    { title: t("E-mail"), render: (_, record) => record.email || record.emailId || "-" },
    { title: t("Telefoon"), render: (_, record) => record.phone || record.phoneNo || record.phoneNumber || "-" },
    { title: t("Status"), render: (_, record) => String(record.status) === "false" ? <Tag>{t("Inactief")}</Tag> : <Tag color="green">{t("Actief")}</Tag> },
    { title: t("Acties"), render: (_, record) => <Button size="small" onClick={() => openEdit(record)}>{t("Wijzigen")}</Button> },
  ];

  return (
    <WorkspaceLayout title={t("Vendors")} subtitle={t("Beheer leveranciers en partners voor je recruitment.")} actions={<Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>{t("Vendor toevoegen")}</Button>}>
      <section className="rw-panel">
        <div className="rw-panel-header compact">
          <div><h2><BankOutlined /> {t("Vendors")}</h2><p>{t("Vendors kun je koppelen aan vacatures en talent.")}</p></div>
        </div>
        <Input className="rw-search-input" prefix={<SearchOutlined />} placeholder={t("Zoek vendor")} value={query} onChange={(event) => setQuery(event.target.value)} />
        {loading ? <Spin /> : error ? <div className="rw-error-state">{String(error)}</div> : partners.length ? <Table rowKey={(record) => getEntityId(record, ["partnerId", "vendorId", "id"])} dataSource={partners} columns={columns} pagination={{ pageSize: 10 }} /> : <Empty description={t("Geen vendors gevonden")} />}
      </section>
      <PartnerFormModal sectors={data.sectors || []} open={modalOpen} editing={editing} context={context} refresh={refresh} onClose={() => { setModalOpen(false); setEditing(null); }} />
    </WorkspaceLayout>
  );
}
