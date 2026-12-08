import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Button, Descriptions, Empty, Form, Input, Select, Spin, Table, Tag, message } from "antd";
import { ReloadOutlined } from "@ant-design/icons";
import WorkspaceLayout from "../components/WorkspaceLayout";
import ProfileHeader from "../components/ProfileHeader";
import DossierTabs from "../../../Components/UI/Patterns/DossierTabs";
import { readDossierSections } from '../services/dossierSections';
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { formatApiError, getEntityId, rdmRecruitmentApi } from "../services/rdmRecruitmentApi";
import { departmentOptions, roleOptions } from "../services/workspaceUi";

import useT from "../../../Language/useT";
const contactToForm = (contact = {}) => ({
  salutation: contact.salutation || "",
  firstName: contact.firstName || "",
  middleName: contact.middleName || "",
  lastName: contact.lastName || "",
  emailId: contact.emailId || contact.email || "",
  phoneNumber: contact.phoneNumber || contact.phone || "",
  mobileNumber: contact.mobileNumber || "",
  designationTypeId: contact.designationTypeId || contact.roleTypeId || contact.designation || "",
  departmentId: contact.departmentId || contact.department || "",
  customerId: contact.customerId || "",
  linkedin_public_url: contact.linkedin_public_url || contact.linkedin || contact.linkedIn || "",
});

const noteText = (record = {}) => record.notes || record.note || record.description || record.text || "-";

export default function ContactDetailPage() {
  const t = useT();
  const { contactId } = useParams();
  const { data, loading, refresh, context } = useRecruitmentWorkspaceData();
  const [contact, setContact] = useState(null);
  const [loadErrors, setLoadErrors] = useState([]);
  const detailVersion = useRef(0);
  const [notes, setNotes] = useState([]);
  const [saving, setSaving] = useState(false);
  const [form] = Form.useForm();
  const [noteForm] = Form.useForm();

  const options = useMemo(() => ({
    customers: data.customers.map((customer) => ({ value: getEntityId(customer, ["customerId", "id"]), label: customer.name || customer.customerName || t("Klant") })).filter((option) => option.value),
    departments: departmentOptions(data.departments),
    roles: roleOptions(data.roles),
  }), [data.customers, data.departments, data.roles]);

  const customer = useMemo(() => data.customers.find((item) => String(getEntityId(item, ["customerId", "id"])) === String(contact?.customerId)), [data.customers, contact?.customerId]);
  const relatedOpportunities = useMemo(() => data.opportunities.filter((item) => String(item.contactId || item.contact) === String(contactId)), [data.opportunities, contactId]);
  const relatedVacancies = useMemo(() => data.requirements.filter((item) => String(item.contactId || item.sponserId) === String(contactId)), [data.requirements, contactId]);

  const loadDetail = async () => {
    const version = ++detailVersion.current;
    const fromList = data.contacts.find((item) => String(getEntityId(item, ["contactId", "id"])) === String(contactId));
    if (fromList) setContact(fromList);
    const result = await readDossierSections({profile:{label:'Contactgegevens',load:()=>rdmRecruitmentApi.fetchContactById(contactId),fallback:fromList || null},notes:{label:'Notities',load:()=>rdmRecruitmentApi.fetchContactNotes(contactId),fallback:[]}});
    if (version !== detailVersion.current) return;
    setContact(result.data.profile); setNotes(result.data.notes); setLoadErrors(result.failed);
  };

  useEffect(() => { loadDetail(); }, [contactId, data.contacts.length]);
  useEffect(() => { if (contact) form.setFieldsValue(contactToForm(contact)); }, [contact, form]);

  const saveContact = async (values) => {
    setSaving(true);
    try {
      await rdmRecruitmentApi.updateContact(contactId, { ...contact, ...values }, { ...context, customerId: values.customerId || contact?.customerId });
      message.success(t("Contactpersoon bijgewerkt."));
      await refresh();
      await loadDetail();
    } catch (error) { message.error(formatApiError(error, "Contactpersoon bijwerken mislukt.")); }
    finally { setSaving(false); }
  };

  const saveNote = async (values) => {
    setSaving(true);
    try {
      await rdmRecruitmentApi.addContactNote({ ...values, contactId }, { ...context, contactId });
      message.success(t("Contactnotitie toegevoegd."));
      noteForm.resetFields();
      setNotes(await rdmRecruitmentApi.fetchContactNotes(contactId));
    } catch (error) { message.error(formatApiError(error, "Contactnotitie toevoegen mislukt.")); }
    finally { setSaving(false); }
  };

  return (
    <WorkspaceLayout title={t("Contactpersoon")} subtitle={t("Contactgegevens, klantkoppeling en notities.")} actions={<Button icon={<ReloadOutlined />} onClick={loadDetail}>{t("Vernieuwen")}</Button>}>
      {loadErrors.length > 0 && <Alert className="rw-alert" type="warning" showIcon message={t("Niet alle gegevens zijn geladen")} description={t("{parts}. Probeer opnieuw met Vernieuwen.", { parts: loadErrors.join(", ") })} />}
      {loading && !contact ? <Spin /> : !contact ? <Empty description={t("Contactpersoon niet gevonden")} /> : (
        <>
        <ProfileHeader
          tone="blue"
          round
          name={contact.fullName || t("Contactpersoon")}
          subtitle={[contact.designation || contact.designationName, contact.customerName || contact.tagWithCompany].filter(Boolean).join(" · ") || null}
          facts={[
            { label: t("E-mail"), value: contact.emailId || contact.email },
            { label: t("Mobiel"), value: contact.mobileNumber || contact.phoneNumber },
            { label: t("Opportunities"), value: relatedOpportunities.length },
            { label: t("Vacatures"), value: relatedVacancies.length },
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
                    <Descriptions.Item label={t("Naam")}>{contact.fullName || "-"}</Descriptions.Item>
                    <Descriptions.Item label={t("Klant")}>{customer ? <Link to={`/recruitment-workspace/customers/${getEntityId(customer, ["customerId", "id"])}`}>{customer.name}</Link> : contact.customerName || "-"}</Descriptions.Item>
                    <Descriptions.Item label={t("E-mail")}>{contact.email || contact.emailId || "-"}</Descriptions.Item>
                    <Descriptions.Item label={t("Telefoon")}>{contact.phone || contact.phoneNumber || "-"}</Descriptions.Item>
                    <Descriptions.Item label={t("Mobiel")}>{contact.mobileNumber || "-"}</Descriptions.Item>
                    <Descriptions.Item label={t("Functie")}>{contact.designation || contact.designationType || contact.roleType || "-"}</Descriptions.Item>
                    <Descriptions.Item label={t("Afdeling")}>{contact.department || contact.departmentName || "-"}</Descriptions.Item>
                    <Descriptions.Item label={t("LinkedIn")} span={2}>{contact.linkedin_public_url || contact.linkedin || contact.linkedIn || "-"}</Descriptions.Item>
                  </Descriptions>
                </section>
                <section className="rw-panel">
                  <h2>{t("Contactpersoon wijzigen")}</h2>
                  <Form form={form} disabled={saving} layout="vertical" onFinish={saveContact}>
                    <div className="rw-form-grid two">
                      <Form.Item label={t("Aanhef")} name="salutation"><Input /></Form.Item>
                      <Form.Item label={t("Klant")} name="customerId"><Select allowClear showSearch optionFilterProp="label" options={options.customers} /></Form.Item>
                      <Form.Item label={t("Voornaam")} name="firstName" rules={[{ required: true, message: t("Voornaam is verplicht.") }]}><Input /></Form.Item>
                      <Form.Item label={t("Tussenvoegsel")} name="middleName"><Input /></Form.Item>
                      <Form.Item label={t("Achternaam")} name="lastName" rules={[{ required: true, message: t("Achternaam is verplicht.") }]}><Input /></Form.Item>
                      <Form.Item label={t("E-mail")} name="emailId" rules={[{ type: "email", message: t("Vul een geldig e-mailadres in.") }]}><Input /></Form.Item>
                      <Form.Item label={t("Telefoon")} name="phoneNumber"><Input /></Form.Item>
                      <Form.Item label={t("Mobiel")} name="mobileNumber"><Input /></Form.Item>
                      <Form.Item label={t("Functie")} name="designationTypeId"><Select allowClear showSearch optionFilterProp="label" options={options.roles} /></Form.Item>
                      <Form.Item label={t("Afdeling")} name="departmentId"><Select allowClear showSearch optionFilterProp="label" options={options.departments} /></Form.Item>
                      <Form.Item label={t("LinkedIn")} name="linkedin_public_url"><Input /></Form.Item>
                    </div>
                    <Button type="primary" htmlType="submit" loading={saving}>{t("Vacatures opslaan")}</Button>
                  </Form>
                </section>
              </>,
            },
            {
              key: "notes",
              label: t("Notities ({n})", { n: notes.length }),
              children: <section className="rw-panel">
                <div className="rw-panel-header compact"><div><h2>{t("Contactnotities")}</h2><p>{t("Bewaar de afspraken en belangrijke informatie.")}</p></div></div>
                <Form form={noteForm} disabled={saving} layout="vertical" onFinish={saveNote}>
                  <Form.Item label={t("Nieuwe notitie")} name="notes" rules={[{ required: true, message: t("Vul een notitie in.") }]}><Input.TextArea rows={3} /></Form.Item>
                  <Button type="primary" htmlType="submit" loading={saving}>{t("Notitie toevoegen")}</Button>
                </Form>
                <Table
                  className="rw-spaced-table"
                  rowKey={(record, index) => record.noteId || record.contactNoteId || record.id || index}
                  dataSource={notes}
                  pagination={false}
                  columns={[
                    { title: t("Notitie"), render: (_, record) => noteText(record) },
                    { title: t("Datum"), width: 180, render: (_, record) => record.creationDate || record.createdAt || record.date || "-" },
                  ]}
                />
              </section>,
            },
            {
              key: "opportunities",
              label: t("Opportunities ({n})", { n: relatedOpportunities.length }),
              children: <section className="rw-panel"><Table rowKey={(record) => getEntityId(record, ["opportunityId", "id"])} dataSource={relatedOpportunities} pagination={false} columns={[{ title: t("Opportunity"), dataIndex: "name", render: (text, record) => <Link to={`/recruitment-workspace/opportunities/${getEntityId(record, ["opportunityId", "id"])}`}>{text || "Opportunity"}</Link> }, { title: t("Bedrag"), render: (_, record) => record.proposalAmount ? `${record.currency || ""} ${record.proposalAmount}` : "-" }, { title: t("Status"), render: (_, record) => <Tag>{record.status || "Open"}</Tag> }]} /></section>,
            },
            {
              key: "vacancies",
              label: t("Vacatures ({n})", { n: relatedVacancies.length }),
              children: <section className="rw-panel"><Table rowKey={(record) => getEntityId(record, ["recruitmentId", "id"])} dataSource={relatedVacancies} pagination={false} columns={[{ title: t("Vacature"), dataIndex: "title", render: (text, record) => <Link to={`/recruitment-workspace/vacatures/${getEntityId(record, ["recruitmentId", "id"])}`}>{text || "Vacature"}</Link> }, { title: t("Posities"), dataIndex: "positions" }, { title: t("Workflow"), dataIndex: "workflowName" }, { title: t("Status"), render: (_, record) => <Tag>{record.status || "Open"}</Tag> }]} /></section>,
            },
          ]}
        />
        </>
      )}
    </WorkspaceLayout>
  );
}
