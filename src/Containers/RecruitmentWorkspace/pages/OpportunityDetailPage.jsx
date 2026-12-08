import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Button, DatePicker, Descriptions, Empty, Form, Input, Select, Spin, Table, message } from "antd";
import { PlusOutlined, ReloadOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import WorkspaceLayout from "../components/WorkspaceLayout";
import ProfileHeader from "../components/ProfileHeader";
import DossierTabs from "../../../Components/UI/Patterns/DossierTabs";
import { readDossierSections } from '../services/dossierSections';
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { formatApiError, getEntityId, rdmRecruitmentApi } from "../services/rdmRecruitmentApi";
import { contactOptions, customerOptions, recruiterOptions } from "../services/workspaceUi";

import useT from "../../../Language/useT";
const toDate = (value) => {
  const parsed = value ? dayjs(value) : null;
  return parsed?.isValid() ? parsed : null;
};

const opportunityToForm = (opportunity = {}, context = {}) => ({
  opportunityName: opportunity.opportunityName || opportunity.name || "",
  startDate: toDate(opportunity.startDate),
  endDate: toDate(opportunity.endDate),
  proposalAmount: opportunity.proposalAmount || "",
  currency: opportunity.currency || context.currency || "EUR",
  description: opportunity.description || "",
  salesUserIds: opportunity.salesUserIds || opportunity.assignedTo || opportunity.ownerId,
  customerId: opportunity.customerId,
  contact: opportunity.contact || opportunity.contactId,
});

export default function OpportunityDetailPage() {
  const t = useT();
  const { opportunityId } = useParams();
  const { data, loading, refresh, context } = useRecruitmentWorkspaceData();
  const [opportunity, setOpportunity] = useState(null);
  const [loadErrors, setLoadErrors] = useState([]);
  const detailVersion = useRef(0);
  const [saving, setSaving] = useState(false);
  const [contacts, setContacts] = useState([]);
  const [notes, setNotes] = useState([]);
  const [form] = Form.useForm();
  const [noteForm] = Form.useForm();
  const vacancies = useMemo(() => data.requirements.filter((item) => String(item.opportunityId) === String(opportunityId)), [data.requirements, opportunityId]);
  const customer = useMemo(() => data.customers.find((item) => String(item.customerId || item.id) === String(opportunity?.customerId)), [data.customers, opportunity?.customerId]);
  const options = useMemo(() => ({
    customers: customerOptions(data.customers),
    contacts: contactOptions(contacts.length ? contacts : data.contacts),
    salesUsers: recruiterOptions(data.salesUsers.length ? data.salesUsers : data.recruiters),
    currencies: data.currencies.map((item) => ({ value: item.currencyName || item.currency || item.code, label: item.currencyName || item.currency || item.code })).filter((item) => item.value),
  }), [data.customers, data.contacts, data.salesUsers, data.recruiters, data.currencies, contacts]);

  const loadDetail = async () => {
    const version = ++detailVersion.current;
    const fromList = data.opportunities.find((item) => String(getEntityId(item, ["opportunityId", "id"])) === String(opportunityId));
    setOpportunity(fromList || null);
    const result = await readDossierSections({profile:{label:'Opportunitygegevens',load:()=>rdmRecruitmentApi.fetchOpportunityById(opportunityId),fallback:fromList || null},notes:{label:'Notities',load:()=>rdmRecruitmentApi.fetchOpportunityNotes(opportunityId),fallback:[]}});
    if (version !== detailVersion.current) return;
    setOpportunity(result.data.profile); setNotes(result.data.notes); setLoadErrors(result.failed);
  };

  const loadContactsForCustomer = async (customerId) => {
    if (!customerId) {
      setContacts([]);
      return;
    }
    try { setContacts(await rdmRecruitmentApi.fetchCustomerContacts(customerId)); }
    catch (_) { setContacts(data.contacts.filter((contact) => String(contact.customerId) === String(customerId))); }
  };

  useEffect(() => { loadDetail(); }, [opportunityId, data.opportunities.length]);
  useEffect(() => {
    if (opportunity) {
      form.setFieldsValue(opportunityToForm(opportunity, context));
      loadContactsForCustomer(opportunity.customerId);
    }
  }, [opportunity, form]);

  const save = async (values) => {
    setSaving(true);
    try {
      await rdmRecruitmentApi.updateOpportunity(opportunityId, { ...opportunity, ...values }, context);
      message.success(t("Opportunity bijgewerkt."));
      await refresh();
      await loadDetail();
    } catch (error) { message.error(formatApiError(error, "Opportunity bijwerken mislukt.")); }
    finally { setSaving(false); }
  };

  const saveNote = async (values) => {
    setSaving(true);
    try {
      await rdmRecruitmentApi.addOpportunityNote({ ...values, opportunityId }, { ...context, opportunityId });
      message.success(t("Notitie toegevoegd."));
      noteForm.resetFields();
      setNotes(await rdmRecruitmentApi.fetchOpportunityNotes(opportunityId));
    } catch (error) { message.error(formatApiError(error, "Notitie toevoegen mislukt.")); }
    finally { setSaving(false); }
  };

  return (
    <WorkspaceLayout title={t("Opportunity")} subtitle={t("Beheer de opportunity en open gekoppelde vacatures.")} actions={<><Button icon={<ReloadOutlined />} onClick={loadDetail}>{t("Vernieuwen")}</Button><Link to={`/recruitment-workspace/vacatures/new?opportunityId=${opportunityId}`}><Button type="primary" icon={<PlusOutlined />}>{t("Vacature toevoegen")}</Button></Link></>}>
      {loadErrors.length > 0 && <Alert className="rw-alert" type="warning" showIcon message={t("Niet alle gegevens zijn geladen")} description={t("{parts}. Probeer opnieuw met Vernieuwen.", { parts: loadErrors.join(", ") })} />}
      {loading && !opportunity ? <Spin /> : !opportunity ? <Empty description={t("Opportunity niet gevonden")} /> : (
        <>
        <ProfileHeader
          tone="blue"
          name={opportunity.name || opportunity.opportunityName || t("Opportunity")}
          subtitle={opportunity.customerName || opportunity.accountName || null}
          badges={[opportunity.stageName && { label: opportunity.stageName, tone: "blue" }]}
          facts={[
            { label: t("Voorstelbedrag"), value: opportunity.proposalAmount ? `${opportunity.proposalAmount} ${opportunity.currency || ""}` : null },
            { label: t("Startdatum"), value: opportunity.startDate ? String(opportunity.startDate).slice(0, 10) : null },
            { label: t("Einddatum"), value: opportunity.endDate ? String(opportunity.endDate).slice(0, 10) : null },
            { label: t("Vacatures"), value: vacancies.length },
            { label: t("Contactpersonen"), value: contacts.length },
          ]}
        />
        <DossierTabs className="rw-dossier-panel"
          items={[
            {
              key: "overview",
              label: t("Overzicht"),
              children: <>
                <section className="rw-panel"><Descriptions bordered column={{ xs: 1, sm: 1, md: 2 }} size="small"><Descriptions.Item label={t("Naam")}>{opportunity.name}</Descriptions.Item><Descriptions.Item label={t("Klant")}>{customer?.name || opportunity.customerName || opportunity.customerId || "-"}</Descriptions.Item><Descriptions.Item label={t("Bedrag")}>{opportunity.currency || ""} {opportunity.proposalAmount || "-"}</Descriptions.Item><Descriptions.Item label={t("Contactpersoon")}>{opportunity.contactId || opportunity.contact || "-"}</Descriptions.Item><Descriptions.Item label={t("Startdatum")}>{opportunity.startDate ? dayjs(opportunity.startDate).format("DD-MM-YYYY") : "-"}</Descriptions.Item><Descriptions.Item label={t("Einddatum")}>{opportunity.endDate ? dayjs(opportunity.endDate).format("DD-MM-YYYY") : "-"}</Descriptions.Item><Descriptions.Item label={t("Omschrijving")} span={2}>{opportunity.description || "-"}</Descriptions.Item></Descriptions></section>
                <section className="rw-panel"><h2>{t("Opportunity wijzigen")}</h2><Form form={form} disabled={saving} layout="vertical" onFinish={save}><div className="rw-form-grid three"><Form.Item label={t("Naam")} name="opportunityName" rules={[{ required: true }]}><Input /></Form.Item><Form.Item label={t("Startdatum")} name="startDate"><DatePicker className="rw-full" /></Form.Item><Form.Item label={t("Einddatum")} name="endDate"><DatePicker className="rw-full" /></Form.Item><Form.Item label={t("Verwachte omzet")} name="proposalAmount"><Input /></Form.Item><Form.Item label={t("Valuta")} name="currency"><Select options={options.currencies.length ? options.currencies : [{ value: context.currency, label: context.currency }]} /></Form.Item><Form.Item label={t("Verantwoordelijke")} name="salesUserIds"><Select showSearch optionFilterProp="label" options={options.salesUsers} /></Form.Item><Form.Item label={t("Klant")} name="customerId" rules={[{ required: true }]}><Select showSearch optionFilterProp="label" options={options.customers} onChange={loadContactsForCustomer} /></Form.Item><Form.Item label={t("Contactpersoon")} name="contact"><Select allowClear showSearch optionFilterProp="label" options={options.contacts} /></Form.Item><Form.Item label={t("Omschrijving")} name="description" className="rw-grid-span-3"><Input.TextArea rows={3} /></Form.Item></div><Button type="primary" htmlType="submit" loading={saving}>{t("Vacatures opslaan")}</Button></Form></section>
              </>,
            },
            {
              key: "notes",
              label: t("Notities ({n})", { n: notes.length }),
              children: <section className="rw-panel">
                <div className="rw-panel-header compact"><div><h2>{t("Notities")}</h2><p>{t("Notities bij deze opportunity.")}</p></div></div>
                <Form form={noteForm} disabled={saving} layout="vertical" onFinish={saveNote}>
                  <Form.Item label={t("Nieuwe notitie")} name="notes" rules={[{ required: true, message: t("Vul een notitie in.") }]}><Input.TextArea rows={3} /></Form.Item>
                  <Button type="primary" htmlType="submit" loading={saving}>{t("Notitie toevoegen")}</Button>
                </Form>
                <Table
                  className="rw-spaced-table"
                  rowKey={(record, index) => record.noteId || record.opportunityNoteId || record.id || index}
                  dataSource={notes}
                  pagination={false}
                  columns={[
                    { title: t("Notitie"), render: (_, record) => record.notes || record.note || record.description || "-" },
                    { title: t("Datum"), width: 180, render: (_, record) => record.creationDate || record.createdAt || record.date || "-" },
                  ]}
                />
              </section>,
            },
            {
              key: "vacancies",
              label: t("Gekoppelde vacatures ({n})", { n: vacancies.length }),
              children: <section className="rw-panel"><Table rowKey={(record) => getEntityId(record, ["recruitmentId", "id"])} dataSource={vacancies} pagination={false} columns={[{ title: t("Vacature"), dataIndex: "title", render: (text, record) => <Link to={`/recruitment-workspace/vacatures/${record.recruitmentId || record.id}`}>{text}</Link> }, { title: t("Posities"), dataIndex: "positions" }, { title: t("Workflow"), dataIndex: "workflowName" }, { title: t("Status"), dataIndex: "status" }]} /></section>,
            },
          ]}
        />
        </>
      )}
    </WorkspaceLayout>
  );
}
