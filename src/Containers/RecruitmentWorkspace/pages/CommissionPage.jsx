import { useCallback, useEffect, useMemo, useState } from "react";
import dayjs from "dayjs";
import { Button, DatePicker, Empty, Form, Input, InputNumber, Modal, Select, Spin, Table, Tabs, message } from "antd";
import { PlusOutlined, ReloadOutlined } from "@ant-design/icons";
import WorkspaceLayout from "../components/WorkspaceLayout";
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { formatApiError, getEntityId, rdmRecruitmentApi } from "../services/rdmRecruitmentApi";
import useT from "../../../Language/useT";

const REQUIREMENT_TYPES = [["Permanent", "Vast"], ["Contractor", "Contract"], ["Other", "Overig"]];
const DEALS = [["Percentage", "Percentage"], ["Fixed", "Vast bedrag"]];

const formatAmount = (row) => {
  const amount = Number(row.commissionAmount);
  if (!Number.isFinite(amount)) return row.commissionAmount || "—";
  if (row.commissionDeal === "Percentage") return `${amount}%`;
  try { return new Intl.NumberFormat("nl-NL", { style: "currency", currency: row.currency || "EUR" }).format(amount); } catch { return `${amount} ${row.currency || ""}`; }
};

export default function CommissionPage() {
  const t = useT();
  const { data, context } = useRecruitmentWorkspaceData();
  const [kind, setKind] = useState("customer");
  const [rows, setRows] = useState({ customer: [], partner: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form] = Form.useForm();

  const load = useCallback(async () => {
    if (!context.organizationId) return;
    setLoading(true); setError(null);
    try {
      const [customer, partner] = await Promise.all([
        rdmRecruitmentApi.fetchCustomerCommissions(context.organizationId),
        rdmRecruitmentApi.fetchPartnerCommissions(context.organizationId),
      ]);
      setRows({ customer, partner });
    } catch (err) {
      setError(formatApiError(err, t("Commissies konden niet worden geladen.")));
    } finally {
      setLoading(false);
    }
  }, [context.organizationId, t]);

  useEffect(() => { load(); }, [load]);

  const names = useMemo(() => ({
    customer: Object.fromEntries(data.customers.map((item) => [getEntityId(item, ["customerId", "id"]), item.name || item.customerName])),
    partner: Object.fromEntries(data.partners.map((item) => [getEntityId(item, ["partnerId", "id"]), item.partnerName || item.name])),
  }), [data.customers, data.partners]);

  const relationOptions = kind === "customer"
    ? Object.entries(names.customer).map(([value, label]) => ({ value, label: label || value }))
    : Object.entries(names.partner).map(([value, label]) => ({ value, label: label || value }));

  const typeLabel = (value) => t((REQUIREMENT_TYPES.find(([key]) => key === value) || [value, value || "—"])[1]);
  const dealLabel = (value) => t((DEALS.find(([key]) => key === value) || [value, value || "—"])[1]);

  const columns = [
    { title: t(kind === "customer" ? "Klant" : "Vendor"), render: (_, row) => names[kind][kind === "customer" ? row.customerId : row.partnerId] || "—" },
    { title: t("Type vacature"), dataIndex: "requirementType", render: typeLabel },
    { title: t("Soort afspraak"), dataIndex: "commissionDeal", render: dealLabel },
    { title: t("Commissie"), render: (_, row) => formatAmount(row) },
    { title: t("Betaaldatum"), dataIndex: "paymentDate", render: (value) => (value ? dayjs(value).format("DD-MM-YYYY") : "—") },
    { title: t("Laatst bijgewerkt"), dataIndex: "lastUpdatedOn", render: (value) => (value ? dayjs(value).format("DD-MM-YYYY") : "—") },
  ];

  const submit = async (values) => {
    if (saving) return;
    setSaving(true);
    const payload = {
      OrgId: context.organizationId,
      requirementType: values.requirementType,
      commissionDeal: values.commissionDeal,
      commissionAmount: String(values.commissionAmount),
      currency: values.currency,
      paymentDate: values.paymentDate ? values.paymentDate.format("YYYY-MM-DD") : "",
      ...(kind === "customer" ? { customerId: values.relationId } : { partnerId: values.relationId }),
    };
    try {
      if (kind === "customer") await rdmRecruitmentApi.createCustomerCommission(payload);
      else await rdmRecruitmentApi.createPartnerCommission(payload);
      message.success(t("Commissie opgeslagen."));
      setOpen(false);
      form.resetFields();
      await load();
    } catch (err) {
      message.error(formatApiError(err, t("Commissie opslaan mislukt. Je invoer is behouden.")));
    } finally {
      setSaving(false);
    }
  };

  return (
    <WorkspaceLayout
      title={t("Commissie")}
      subtitle={t("Commissieafspraken met klanten en vendors.")}
      actions={<><Button icon={<ReloadOutlined />} onClick={load}>{t("Vernieuwen")}</Button><Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>{t("Commissie toevoegen")}</Button></>}
    >
      <section className="rw-panel">
        <Tabs activeKey={kind} onChange={setKind} items={[
          { key: "customer", label: t("Klanten ({n})", { n: rows.customer.length }) },
          { key: "partner", label: t("Vendors ({n})", { n: rows.partner.length }) },
        ]} />
        {loading ? <Spin /> : error ? <div className="rw-error-state">{error}</div> : rows[kind].length ? (
          <Table rowKey={(row) => row.customerCommissionId || row.partnerCommissionId || JSON.stringify(row)} columns={columns} dataSource={rows[kind]} pagination={{ pageSize: 10 }} scroll={{ x: 800 }} />
        ) : <Empty description={t("Nog geen commissieafspraken")} />}
      </section>

      <Modal title={t("Commissie toevoegen")} open={open} onCancel={saving ? undefined : () => setOpen(false)} footer={null} destroyOnClose>
        <Form form={form} layout="vertical" disabled={saving} onFinish={submit} initialValues={{ currency: context.currency || "EUR", commissionDeal: "Percentage", requirementType: "Permanent" }}>
          <Form.Item label={t(kind === "customer" ? "Klant" : "Vendor")} name="relationId" rules={[{ required: true, message: t("Maak een keuze.") }]}>
            <Select showSearch optionFilterProp="label" options={relationOptions} />
          </Form.Item>
          <div className="rw-form-grid two">
            <Form.Item label={t("Type vacature")} name="requirementType"><Select options={REQUIREMENT_TYPES.map(([value, label]) => ({ value, label: t(label) }))} /></Form.Item>
            <Form.Item label={t("Soort afspraak")} name="commissionDeal"><Select options={DEALS.map(([value, label]) => ({ value, label: t(label) }))} /></Form.Item>
            <Form.Item label={t("Commissie")} name="commissionAmount" rules={[{ required: true, message: t("Vul een bedrag of percentage in.") }]}><InputNumber min={0} className="rw-full" /></Form.Item>
            <Form.Item label={t("Valuta")} name="currency"><Input /></Form.Item>
            <Form.Item label={t("Betaaldatum")} name="paymentDate"><DatePicker className="rw-full" format="DD-MM-YYYY" /></Form.Item>
          </div>
          <div className="rw-sticky-actions inline">
            <Button onClick={() => setOpen(false)} disabled={saving}>{t("Annuleren")}</Button>
            <Button type="primary" htmlType="submit" loading={saving}>{t("Opslaan")}</Button>
          </div>
        </Form>
      </Modal>
    </WorkspaceLayout>
  );
}
