import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Button, Descriptions, Empty, Form, Input, Modal, Popconfirm, Select, Spin, Table, Tag, message } from "antd";
import { DeleteOutlined, EditOutlined, PlusOutlined, ReloadOutlined } from "@ant-design/icons";
import WorkspaceLayout from "../components/WorkspaceLayout";
import ProfileHeader from "../components/ProfileHeader";
import DossierTabs from "../../../Components/UI/Patterns/DossierTabs";
import { readDossierSections } from '../services/dossierSections';
import { authenticatedDownload } from '../../../Components/Utils/authenticatedDownload';
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { formatApiError, getDocumentDownloadUrl, getEntityId, rdmRecruitmentApi } from "../services/rdmRecruitmentApi";
import { departmentOptions, roleOptions } from "../services/workspaceUi";

import useT from "../../../Language/useT";
const firstAddress = (record = {}) => Array.isArray(record.address) && record.address.length ? record.address[0] : {};
const partnerToForm = (partner = {}) => {
  const address = firstAddress(partner);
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

const contactToForm = (contact = {}, partnerId) => ({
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
  partnerId,
});

export default function PartnerDetailPage() {
  const t = useT();
  const { partnerId } = useParams();
  const { data, loading, refresh, context } = useRecruitmentWorkspaceData();
  const [partner, setPartner] = useState(null);
  const [loadErrors, setLoadErrors] = useState([]);
  const detailVersion = useRef(0);
  const [contacts, setContacts] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [notes, setNotes] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [skills, setSkills] = useState([]);
  const [saving, setSaving] = useState(false);
  const [contactModal, setContactModal] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [form] = Form.useForm();
  const [contactForm] = Form.useForm();
  const [noteForm] = Form.useForm();
  const [skillForm] = Form.useForm();

  const options = useMemo(() => ({ departments: departmentOptions(data.departments), roles: roleOptions(data.roles) }), [data.departments, data.roles]);

  const loadDetail = async () => {
    const version = ++detailVersion.current;
    const fromList = (data.partners || []).find((item) => String(getEntityId(item, ["partnerId", "vendorId", "id"])) === String(partnerId));
    setPartner(fromList || null);
    const result = await readDossierSections({
      profile:{label:'Partnergegevens',load:()=>rdmRecruitmentApi.fetchPartnerById(partnerId),fallback:fromList || null},
      contacts:{label:'Contactpersonen',load:()=>rdmRecruitmentApi.fetchPartnerContacts(partnerId),fallback:[]},
      documents:{label:'Documenten',load:()=>rdmRecruitmentApi.fetchPartnerDocuments(partnerId),fallback:[]},
      notes:{label:'Notities',load:()=>rdmRecruitmentApi.fetchPartnerNotes(partnerId),fallback:[]},
      opportunities:{label:'Opportunities',load:()=>rdmRecruitmentApi.fetchPartnerOpportunities(partnerId),fallback:[]},
      skills:{label:'Vaardigheden',load:()=>rdmRecruitmentApi.fetchPartnerSkills(partnerId),fallback:[]},
    });
    if (version !== detailVersion.current) return;
    setPartner(result.data.profile); setContacts(result.data.contacts); setDocuments(result.data.documents); setNotes(result.data.notes); setOpportunities(result.data.opportunities); setSkills(result.data.skills); setLoadErrors(result.failed);
  };

  useEffect(() => { loadDetail(); }, [partnerId, data.partners.length]);
  useEffect(() => { if (partner) form.setFieldsValue(partnerToForm(partner)); }, [partner, form]);
  useEffect(() => { if (contactModal) { contactForm.resetFields(); contactForm.setFieldsValue(contactToForm(editingContact || {}, partnerId)); } }, [contactModal, editingContact, partnerId, contactForm]);

  const savePartner = async (values) => {
    setSaving(true);
    try {
      await rdmRecruitmentApi.updatePartner(partnerId, values, context);
      message.success(t("Vendor bijgewerkt."));
      await refresh();
      await loadDetail();
    } catch (error) { message.error(formatApiError(error, "Vendor bijwerken mislukt.")); }
    finally { setSaving(false); }
  };

  const saveContact = async (values) => {
    setSaving(true);
    try {
      const contactId = getEntityId(editingContact, ["contactId", "partnerContactId", "id"]);
      if (editingContact && contactId) await rdmRecruitmentApi.updatePartnerContact(contactId, values, { ...context, partnerId });
      else await rdmRecruitmentApi.createPartnerContact(values, { ...context, partnerId });
      message.success(t(editingContact ? "Contactpersoon bijgewerkt." : "Contactpersoon toegevoegd."));
      setContactModal(false);
      setEditingContact(null);
      contactForm.resetFields();
      await loadDetail();
      await refresh();
    } catch (error) { message.error(formatApiError(error, "Contact opslaan mislukt.")); }
    finally { setSaving(false); }
  };

  const addNote = async (values) => {
    setSaving(true);
    try {
      await rdmRecruitmentApi.addPartnerNote({ ...values, partnerId, userId: context.userId });
      message.success(t("Notitie toegevoegd."));
      noteForm.resetFields();
      await loadDetail();
    } catch (error) { message.error(formatApiError(error, "Notitie toevoegen mislukt.")); }
    finally { setSaving(false); }
  };

  const addSkill = async (values) => {
    setSaving(true);
    try {
      await rdmRecruitmentApi.addPartnerSkill(values, { ...context, partnerId });
      message.success(t("Skill toegevoegd."));
      skillForm.resetFields();
      await loadDetail();
    } catch (error) { message.error(formatApiError(error, "Skill toevoegen mislukt.")); }
    finally { setSaving(false); }
  };

  const deleteSkill = async (record) => {
    try {
      await rdmRecruitmentApi.deletePartnerSkill(getEntityId(record, ["skillSetDetailsId", "id"]));
      message.success(t("Skill verwijderd."));
      await loadDetail();
    } catch (error) { message.error(formatApiError(error, "Skill verwijderen mislukt.")); }
  };

  return (
    <WorkspaceLayout title={t("Vendordossier")} subtitle={t("Beheer partnergegevens, contactpersonen en vaardigheden.")} actions={<Button icon={<ReloadOutlined />} onClick={loadDetail}>{t("Vernieuwen")}</Button>}>
      {loadErrors.length > 0 && <Alert className="rw-alert" type="warning" showIcon message={t("Niet alle gegevens zijn geladen")} description={t("{parts}. Probeer opnieuw met Vernieuwen.", { parts: loadErrors.join(", ") })} />}
      {loading && !partner ? <Spin /> : !partner ? <Empty description={t("Vendor niet gevonden")} /> : (
        <>
        <ProfileHeader
          tone="blue"
          name={partner.name || partner.partnerName || t("Vendor")}
          subtitle={[partner.address?.[0]?.city, partner.address?.[0]?.country].filter(Boolean).join(" · ") || null}
          facts={[
            { label: t("E-mail"), value: partner.email },
            { label: t("Telefoon"), value: partner.phoneNo || partner.phoneNumber },
            { label: t("Website"), value: partner.url },
            { label: t("Contactpersonen"), value: contacts.length },
            { label: t("Skills"), value: skills.length },
          ]}
        />
        <DossierTabs className="rw-dossier-panel"
          items={[
            {
              key: "overview",
              label: t("Overzicht"),
              children: <>
                <section className="rw-panel">
                  <Descriptions bordered column={{ xs: 1, sm: 1, md: 2 }} size="small">
                    <Descriptions.Item label={t("Naam")}>{partner.partnerName || partner.name || "-"}</Descriptions.Item>
                    <Descriptions.Item label={t("Status")}>{String(partner.status) === "false" ? <Tag>{t("Inactief")}</Tag> : <Tag color="green">{t("Actief")}</Tag>}</Descriptions.Item>
                    <Descriptions.Item label={t("E-mail")}>{partner.email || partner.emailId || "-"}</Descriptions.Item>
                    <Descriptions.Item label={t("Telefoon")}>{partner.phoneNo || partner.phone || partner.phoneNumber || "-"}</Descriptions.Item>
                    <Descriptions.Item label={t("Website")}>{partner.url || partner.website || "-"}</Descriptions.Item>
                    <Descriptions.Item label={t("Sector")}>{partner.sectorId || "-"}</Descriptions.Item>
                    <Descriptions.Item label={t("Btw-nummer")}>{partner.taxRegistrationNumber || "-"}</Descriptions.Item>
                    <Descriptions.Item label={t("Bank")}>{partner.bankName || "-"}</Descriptions.Item>
                  </Descriptions>
                </section>
                <section className="rw-panel">
                  <h2>{t("Vendor wijzigen")}</h2>
                  <Form form={form} disabled={saving} layout="vertical" onFinish={savePartner}>
                    <div className="rw-form-grid two">
                      <Form.Item label={t("Naam")} name="partnerName" rules={[{ required: true }]}><Input /></Form.Item>
                      <Form.Item label={t("Website")} name="url"><Input /></Form.Item>
                      <Form.Item label={t("E-mail")} name="email"><Input /></Form.Item>
                      <Form.Item label={t("Telefoon")} name="phoneNo"><Input /></Form.Item>
                      <Form.Item label={t("Sector")} name="sectorId"><Select allowClear showSearch optionFilterProp="label" options={(data.sectors || []).map(item => ({value: item.sectorId || item.id, label: item.sectorName || item.name}))} notFoundContent="Geen sectoren beschikbaar" /></Form.Item>
                      <Form.Item label={t("Status")} name="status"><Select options={[{ value: "true", label: t("Actief") }, { value: "false", label: t("Inactief") }]} /></Form.Item>
                      <Form.Item label={t("Btw-nummer")} name="taxRegistrationNumber"><Input /></Form.Item>
                      <Form.Item label={t("KvK-nummer")} name="businessRegistrationNumber"><Input /></Form.Item>
                      <Form.Item label={t("Bank")} name="bankName"><Input /></Form.Item>
                      <Form.Item label={t("Rekeningnummer")} name="accountNumber"><Input /></Form.Item>
                      <Form.Item label={t("Adres")} name="address1"><Input /></Form.Item>
                      <Form.Item label={t("Plaats")} name="city"><Input /></Form.Item>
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
              children: <section className="rw-panel"><div className="rw-panel-header"><h2>{t("Contactpersonen")}</h2><Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditingContact(null); setContactModal(true); }}>{t("Contact toevoegen")}</Button></div><Table rowKey={(record) => getEntityId(record, ["contactId", "partnerContactId", "id"])} dataSource={contacts} pagination={false} columns={[{ title: t("Naam"), dataIndex: "fullName" }, { title: t("E-mail"), dataIndex: "email" }, { title: t("Telefoon"), dataIndex: "phone" }, { title: t("Functie"), dataIndex: "designation" }, { title: t("Actie"), render: (_, record) => <Button size="small" icon={<EditOutlined />} onClick={() => { setEditingContact(record); setContactModal(true); }}>{t("Wijzigen")}</Button> }]} /></section>,
            },
            {
              key: "skills",
              label: t("Skills ({n})", { n: skills.length }),
              children: <section className="rw-panel"><div className="rw-panel-header"><h2>{t("Skills van deze vendor")}</h2></div><Form form={skillForm} layout="inline" onFinish={addSkill} className="rw-inline-form"><Form.Item name="skillName" rules={[{ required: true, message: t("Skill is verplicht.") }]}><Input placeholder={t("Skill")} /></Form.Item><Form.Item name="level"><Input placeholder={t("Niveau")} /></Form.Item><Button htmlType="submit" type="primary" loading={saving}>{t("Toevoegen")}</Button></Form><Table rowKey={(record) => getEntityId(record, ["skillSetDetailsId", "id"]) || record.skillName} dataSource={skills} pagination={false} columns={[{ title: t("Skill"), render: (_, item) => item.skillName || item.definationName || item.name || "-" }, { title: t("Niveau"), dataIndex: "level" }, { title: t("Actie"), render: (_, record) => <Popconfirm title={t("Skill verwijderen?")} onConfirm={() => deleteSkill(record)}><Button size="small" danger icon={<DeleteOutlined />}>{t("Verwijderen")}</Button></Popconfirm> }]} /></section>,
            },
            {
              key: "documents",
              label: t("Documenten ({n})", { n: documents.length }),
              children: <section className="rw-panel"><div className="rw-panel-header"><h2>{t("Documenten")}</h2></div><Table rowKey={(record) => getEntityId(record, ["documentId", "id"])} dataSource={documents} pagination={false} scroll={{x: 640}} columns={[{ title: t("Document"), render: (_, item) => item.documentTitle || item.documentName || item.name || item.fileName || "Document" }, { title: t("Type"), render: (_, item) => item.documentTypeName || item.type || "-" }, { title: t("Acties"), render: (_, record) => <Button onClick={async () => { try { await authenticatedDownload(getDocumentDownloadUrl(getEntityId(record, ["documentId", "id"])), record.documentTitle || record.documentName || record.fileName || 'Document'); } catch (error) { message.error(error.message || 'Document downloaden mislukt.'); } }}>{t("Downloaden")}</Button> }]} /></section>,
            },
            {
              key: "notes",
              label: t("Notities ({n})", { n: notes.length }),
              children: <section className="rw-panel"><Form form={noteForm} disabled={saving} layout="vertical" onFinish={addNote}><Form.Item label={t("Nieuwe notitie")} name="note" rules={[{ required: true }]}><Input.TextArea rows={3} /></Form.Item><Button type="primary" htmlType="submit" loading={saving}>{t("Notitie toevoegen")}</Button></Form><Table rowKey={(record, index) => getEntityId(record, ["noteId", "id"]) || index} dataSource={notes} pagination={false} columns={[{ title: t("Notitie"), render: (_, item) => item.note || item.notes || item.description || "-" }, { title: t("Datum"), render: (_, item) => item.creationDate || item.createdAt || "-" }]} /></section>,
            },
            {
              key: "opportunities",
              label: t("Opportunities ({n})", { n: opportunities.length }),
              children: <section className="rw-panel"><Table rowKey={(record) => getEntityId(record, ["opportunityId", "id"])} dataSource={opportunities} pagination={false} columns={[{ title: t("Opportunity"), render: (_, record) => <Link to={`/recruitment-workspace/opportunities/${getEntityId(record, ["opportunityId", "id"])}`}>{record.name || record.opportunityName || "Opportunity"}</Link> }, { title: t("Bedrag"), render: (_, record) => `${record.currency || ""} ${record.proposalAmount || "-"}` }, { title: t("Status"), dataIndex: "status" }]} /></section>,
            },
          ]}
        />
        </>
      )}

      <Modal className="rw-dossier-modal" title={t(editingContact ? "Partnercontact wijzigen" : "Partnercontact toevoegen")} open={contactModal} closable={!saving} keyboard={!saving} maskClosable={false} onCancel={() => { if (!saving) { setContactModal(false); setEditingContact(null); } }} footer={null} destroyOnClose width={760}>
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
