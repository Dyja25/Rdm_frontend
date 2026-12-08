import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Button, Descriptions, Empty, Form, Input, Modal, Select, Spin, Table, message } from "antd";
import { EditOutlined, PlusOutlined, ReloadOutlined } from "@ant-design/icons";
import WorkspaceLayout from "../components/WorkspaceLayout";
import ProfileHeader from "../components/ProfileHeader";
import DossierTabs from "../../../Components/UI/Patterns/DossierTabs";
import { readDossierSections } from '../services/dossierSections';
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { formatApiError, getEntityId, rdmRecruitmentApi } from "../services/rdmRecruitmentApi";
import { departmentOptions, roleOptions } from "../services/workspaceUi";

import useT from "../../../Language/useT";
const formatAddress = (value, fallback = "-") => {
  const address = Array.isArray(value) ? value[0] : value;
  if (!address) return fallback;
  if (typeof address !== "object") return String(address);

  const street = [address.street, address.houseNo].filter(Boolean).join(" ");
  const locality = [address.postalCode, address.city || address.town].filter(Boolean).join(" ");
  const parts = [address.address1, address.address2, street, locality, address.state, address.country]
    .filter(Boolean)
    .map(String);

  return [...new Set(parts)].join(", ") || fallback;
};

const customerToForm = (customer = {}) => ({
  name: customer.name || customer.customerName || "",
  website: customer.website || customer.url || "",
  email: customer.email || customer.emailId || "",
  phoneNumber: customer.phoneNumber || customer.phone || "",
  sectorId: customer.sectorId || customer.sector || "",
  vatNumber: customer.vatNumber || customer.btwNumber || customer.taxNumber || "",
  department: customer.department || "",
  address: formatAddress(customer.address || customer.address1, ""),
  billingAddress: formatAddress(customer.billingAddress, ""),
  notes: customer.notes || "",
});

const contactToForm = (contact = {}, customerId) => ({
  salutation: contact.salutation || "",
  firstName: contact.firstName || "",
  middleName: contact.middleName || "",
  lastName: contact.lastName || "",
  emailId: contact.emailId || contact.email || "",
  phoneNumber: contact.phoneNumber || contact.phone || "",
  mobileNumber: contact.mobileNumber || "",
  designationTypeId: contact.designationTypeId || contact.designation || contact.roleTypeId,
  departmentId: contact.departmentId || contact.department,
  linkedin_public_url: contact.linkedin_public_url || contact.linkedin || contact.linkedIn || "",
  customerId: contact.customerId || customerId,
});

export default function CustomerDetailPage() {
  const t = useT();
  const { customerId } = useParams();
  const { data, loading, refresh, context } = useRecruitmentWorkspaceData();
  const [customer, setCustomer] = useState(null);
  const [loadErrors, setLoadErrors] = useState([]);
  const detailVersion = useRef(0);
  const [contacts, setContacts] = useState([]);
  const [saving, setSaving] = useState(false);
  const [contactModal, setContactModal] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [notes, setNotes] = useState([]);
  const [form] = Form.useForm();
  const [contactForm] = Form.useForm();
  const [noteForm] = Form.useForm();

  const options = useMemo(() => ({
    departments: departmentOptions(data.departments),
    roles: roleOptions(data.roles),
  }), [data.departments, data.roles]);

  const relatedVacancies = useMemo(() => data.requirements.filter((item) => String(item.customerId) === String(customerId)), [data.requirements, customerId]);
  const relatedOpportunities = useMemo(() => data.opportunities.filter((item) => String(item.customerId) === String(customerId)), [data.opportunities, customerId]);

  const loadDetail = async () => {
    const version = ++detailVersion.current;
    const fromList = data.customers.find((item) => String(getEntityId(item, ["customerId", "id"])) === String(customerId));
    setCustomer(fromList || null);
    const result = await readDossierSections({profile:{label:'Klantgegevens',load:()=>rdmRecruitmentApi.fetchCustomerById(customerId),fallback:fromList || null},contacts:{label:'Contactpersonen',load:()=>rdmRecruitmentApi.fetchCustomerContacts(customerId),fallback:data.contacts.filter(contact=>String(contact.customerId)===String(customerId))},notes:{label:'Notities',load:()=>rdmRecruitmentApi.fetchCustomerNotes(customerId),fallback:[]}});
    if (version !== detailVersion.current) return;
    setCustomer(result.data.profile); setContacts(result.data.contacts); setNotes(result.data.notes); setLoadErrors(result.failed);
  };

  useEffect(() => { loadDetail(); }, [customerId, data.customers.length, data.contacts.length]);
  useEffect(() => { if (customer) form.setFieldsValue(customerToForm(customer)); }, [customer, form]);
  useEffect(() => {
    if (contactModal) { contactForm.resetFields(); contactForm.setFieldsValue(contactToForm(editingContact || {}, customerId)); }
  }, [contactModal, editingContact, customerId, contactForm]);

  const saveCustomer = async (values) => {
    setSaving(true);
    try {
      await rdmRecruitmentApi.updateCustomer(customerId, { ...customer, ...values }, context);
      message.success(t("Klant bijgewerkt."));
      await refresh();
      await loadDetail();
    } catch (error) { message.error(formatApiError(error, "Klant bijwerken mislukt.")); }
    finally { setSaving(false); }
  };

  const saveContact = async (values) => {
    setSaving(true);
    try {
      const payload = { ...editingContact, ...values, customerId };
      if (editingContact) await rdmRecruitmentApi.updateContact(getEntityId(editingContact, ["contactId", "id"]), payload, { ...context, customerId });
      else await rdmRecruitmentApi.createCustomerContact(payload, { ...context, customerId });
      message.success(t(editingContact ? "Contactpersoon bijgewerkt." : "Contactpersoon toegevoegd."));
      setContactModal(false);
      setEditingContact(null);
      contactForm.resetFields();
      await loadDetail();
      await refresh();
    } catch (error) { message.error(formatApiError(error, t(editingContact ? "Contactpersoon bijwerken mislukt." : "Contactpersoon toevoegen mislukt."))); }
    finally { setSaving(false); }
  };

  const saveNote = async (values) => {
    setSaving(true);
    try {
      await rdmRecruitmentApi.addCustomerNote({ ...values, customerId }, { ...context, customerId });
      message.success(t("Notitie toegevoegd."));
      noteForm.resetFields();
      setNotes(await rdmRecruitmentApi.fetchCustomerNotes(customerId));
    } catch (error) { message.error(formatApiError(error, "Notitie toevoegen mislukt.")); }
    finally { setSaving(false); }
  };

  const openContactModal = (record = null) => {
    setEditingContact(record);
    setContactModal(true);
  };

  return (
    <WorkspaceLayout title={t("Klantdossier")} subtitle={t("Beheer klantgegevens, contactpersonen en notities.")} actions={<Button icon={<ReloadOutlined />} onClick={loadDetail}>{t("Vernieuwen")}</Button>}>
      {loadErrors.length > 0 && <Alert className="rw-alert" type="warning" showIcon message={t("Niet alle gegevens zijn geladen")} description={t("{parts}. Probeer opnieuw met Vernieuwen.", { parts: loadErrors.join(", ") })} />}
      {loading && !customer ? <Spin /> : !customer ? <Empty description={t("Klant niet gevonden")} /> : (
        <>
        <ProfileHeader
          tone="blue"
          name={customer.name || t("Klant")}
          subtitle={[customer.sector || customer.sectorName, customer.address?.[0]?.city].filter(Boolean).join(" · ") || null}
          badges={[relatedVacancies.length > 0 && { label: t(relatedVacancies.length === 1 ? "1 vacature" : "{n} vacatures", { n: relatedVacancies.length }), tone: "blue" }]}
          facts={[
            { label: t("E-mail"), value: customer.email || customer.emailId },
            { label: t("Telefoon"), value: customer.phoneNumber || customer.phoneNo },
            { label: t("Website"), value: customer.url },
            { label: t("Contactpersonen"), value: contacts.length },
            { label: t("Opportunities"), value: relatedOpportunities.length },
          ]}
          actions={<Link to={`/recruitment-workspace/vacatures/new${relatedOpportunities[0] ? `?opportunityId=${encodeURIComponent(relatedOpportunities[0].opportunityId || relatedOpportunities[0].id)}` : ""}`}><Button type="primary">{t("Nieuwe vacature")}</Button></Link>}
        />
        <DossierTabs className="rw-dossier-panel"
          items={[
            {
              key: "overview",
              label: t("Overzicht"),
              children: <>
                <section className="rw-panel">
                  <Descriptions bordered column={{ xs: 1, sm: 1, md: 2 }} size="small">
                    <Descriptions.Item label={t("Naam")}>{customer.name || "-"}</Descriptions.Item>
                    <Descriptions.Item label={t("E-mail")}>{customer.email || customer.emailId || "-"}</Descriptions.Item>
                    <Descriptions.Item label={t("Telefoon")}>{customer.phone || customer.phoneNumber || "-"}</Descriptions.Item>
                    <Descriptions.Item label={t("Website")}>{customer.website || customer.url || "-"}</Descriptions.Item>
                    <Descriptions.Item label={t("Sector")}>{customer.sector || customer.sectorId || "-"}</Descriptions.Item>
                    <Descriptions.Item label={t("Btw-nummer")}>{customer.vatNumber || customer.btwNumber || customer.taxNumber || "-"}</Descriptions.Item>
                    <Descriptions.Item label={t("Adres")} span={2}>{formatAddress(customer.address || customer.address1)}</Descriptions.Item>
                    <Descriptions.Item label={t("Factuuradres")} span={2}>{formatAddress(customer.billingAddress)}</Descriptions.Item>
                  </Descriptions>
                </section>
                <section className="rw-panel">
                  <h2>{t("Klant wijzigen")}</h2>
                  <Form form={form} disabled={saving} layout="vertical" onFinish={saveCustomer}>
                    <div className="rw-form-grid two">
                      <Form.Item label={t("Naam")} name="name" rules={[{ required: true }]}><Input /></Form.Item>
                      <Form.Item label={t("Website")} name="website"><Input /></Form.Item>
                      <Form.Item label={t("E-mail")} name="email"><Input /></Form.Item>
                      <Form.Item label={t("Telefoon")} name="phoneNumber"><Input /></Form.Item>
                      <Form.Item label={t("Sector")} name="sectorId"><Select allowClear showSearch optionFilterProp="label" options={(data.sectors || []).map(item => ({value: item.sectorId || item.id, label: item.sectorName || item.name}))} notFoundContent="Geen sectoren beschikbaar" /></Form.Item>
                      <Form.Item label={t("Btw-nummer")} name="vatNumber"><Input /></Form.Item>
                      <Form.Item label={t("Afdeling")} name="department"><Input /></Form.Item>
                      <Form.Item label={t("Adres")} name="address"><Input /></Form.Item>
                      <Form.Item label={t("Factuuradres")} name="billingAddress"><Input /></Form.Item>
                    </div>
                    <Form.Item label={t("Notities")} name="notes"><Input.TextArea rows={3} /></Form.Item>
                    <Button type="primary" htmlType="submit" loading={saving}>{t("Vacatures opslaan")}</Button>
                  </Form>
                </section>
              </>,
            },
            {
              key: "contacts",
              label: t("Contactpersonen ({n})", { n: contacts.length }),
              children: <section className="rw-panel">
                <div className="rw-panel-header"><h2>{t("Contactpersonen")}</h2><Button type="primary" icon={<PlusOutlined />} onClick={() => openContactModal()}>{t("Contact toevoegen")}</Button></div>
                <Table rowKey={(record) => getEntityId(record, ["contactId", "id"])} dataSource={contacts} pagination={false} columns={[{ title: t("Naam"), dataIndex: "fullName", render: (text, record) => <Link to={`/recruitment-workspace/contacts/${getEntityId(record, ["contactId", "id"])}`}>{text || record.email || t("Contactpersoon")}</Link> }, { title: t("E-mail"), dataIndex: "email" }, { title: t("Telefoon"), dataIndex: "phone" }, { title: t("Functie"), dataIndex: "designation" }, { title: t("Actie"), render: (_, record) => <div className="rw-inline-actions"><Link to={`/recruitment-workspace/contacts/${getEntityId(record, ["contactId", "id"])}`}><Button size="small">{t("Openen")}</Button></Link><Button size="small" icon={<EditOutlined />} onClick={() => openContactModal(record)}>{t("Wijzigen")}</Button></div> }]} />
              </section>,
            },
            {
              key: "notes",
              label: t("Notities ({n})", { n: notes.length }),
              children: <section className="rw-panel">
                <div className="rw-panel-header compact"><div><h2>{t("Notities")}</h2><p>{t("Bewaar de afspraken en belangrijke informatie.")}</p></div></div>
                <Form form={noteForm} disabled={saving} layout="vertical" onFinish={saveNote}>
                  <Form.Item label={t("Nieuwe notitie")} name="notes" rules={[{ required: true, message: t("Vul een notitie in.") }]}><Input.TextArea rows={3} /></Form.Item>
                  <Button type="primary" htmlType="submit" loading={saving}>{t("Notitie toevoegen")}</Button>
                </Form>
                <Table
                  className="rw-spaced-table"
                  rowKey={(record, index) => record.noteId || record.customerNoteId || record.id || index}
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
              key: "opportunities",
              label: t("Opportunities ({n})", { n: relatedOpportunities.length }),
              children: <section className="rw-panel"><Table rowKey={(record) => getEntityId(record, ["opportunityId", "id"])} dataSource={relatedOpportunities} pagination={false} columns={[{ title: t("Opportunity"), dataIndex: "name", render: (text, record) => <Link to={`/recruitment-workspace/opportunities/${record.opportunityId || record.id}`}>{text}</Link> }, { title: t("Bedrag"), render: (_, record) => `${record.currency || ""} ${record.proposalAmount || "-"}` }, { title: t("Contactpersoon"), dataIndex: "contactId" }]} /></section>,
            },
            {
              key: "vacancies",
              label: t("Vacatures ({n})", { n: relatedVacancies.length }),
              children: <section className="rw-panel"><Table rowKey={(record) => getEntityId(record, ["recruitmentId", "id"])} dataSource={relatedVacancies} pagination={false} columns={[{ title: t("Vacature"), dataIndex: "title", render: (text, record) => <Link to={`/recruitment-workspace/vacatures/${record.recruitmentId || record.id}`}>{text}</Link> }, { title: t("Posities"), dataIndex: "positions" }, { title: t("Workflow"), dataIndex: "workflowName" }, { title: t("Status"), dataIndex: "status" }]} /></section>,
            },
          ]}
        />
        </>
      )}
      <Modal className="rw-dossier-modal" title={t(editingContact ? "Contactpersoon wijzigen" : "Contact toevoegen")} open={contactModal} closable={!saving} keyboard={!saving} maskClosable={false} onCancel={() => { if (!saving) { setContactModal(false); setEditingContact(null); } }} footer={null} destroyOnClose width={780}>
        <Form form={contactForm} disabled={saving} layout="vertical" onFinish={saveContact}>
          <div className="rw-form-grid two">
            <Form.Item label={t("Voornaam")} name="firstName" rules={[{ required: true }]}><Input /></Form.Item>
            <Form.Item label={t("Achternaam")} name="lastName" rules={[{ required: true }]}><Input /></Form.Item>
            <Form.Item label={t("E-mail")} name="emailId" rules={[{ type: "email", message: t("Vul een geldig e-mailadres in.") }]}><Input /></Form.Item>
            <Form.Item label={t("Telefoon")} name="phoneNumber"><Input /></Form.Item>
            <Form.Item label={t("Mobiel")} name="mobileNumber"><Input /></Form.Item>
            <Form.Item label={t("Functie")} name="designationTypeId"><Select allowClear showSearch optionFilterProp="label" options={options.roles} /></Form.Item>
            <Form.Item label={t("Afdeling")} name="departmentId"><Select allowClear showSearch optionFilterProp="label" options={options.departments} /></Form.Item>
            <Form.Item label={t("LinkedIn")} name="linkedin_public_url"><Input /></Form.Item>
          </div>
          <div className="rw-inline-actions"><Button onClick={() => { setContactModal(false); setEditingContact(null); }}>{t("Annuleren")}</Button><Button type="primary" htmlType="submit" loading={saving}>{t("Vacatures opslaan")}</Button></div>
        </Form>
      </Modal>
    </WorkspaceLayout>
  );
}
