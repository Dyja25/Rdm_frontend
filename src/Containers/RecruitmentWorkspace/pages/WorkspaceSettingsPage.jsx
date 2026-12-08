import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Button, Card, Form, Input, Modal, Popconfirm, Select, Spin, Table, Tag, message } from "antd";
import {
  BranchesOutlined,
  DatabaseOutlined,
  TeamOutlined,
  ToolOutlined,
  BankOutlined,
  ApartmentOutlined,
  FileTextOutlined,
  PlusOutlined,
  ReloadOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import WorkspaceLayout from "../components/WorkspaceLayout";
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { formatApiError, getEntityId, getEntityName, rdmRecruitmentApi } from "../services/rdmRecruitmentApi";

const labelFor = (item, fields = []) => {
  for (const field of fields) {
    if (item?.[field]) return item[field];
  }
  return getEntityName(item, "-");
};

const endpointTag = (text, type = "default") => <Tag color={type === "write" ? "green" : type === "warning" ? "orange" : undefined}>{text}</Tag>;

function MasterdataCard({
  title,
  icon,
  description,
  items = [],
  columns = [],
  rowKey,
  canCreate = false,
  canEdit = false,
  canDelete = false,
  onCreate,
  onUpdate,
  onDelete,
  formFields = [],
  limitation,
  refresh,
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [form] = Form.useForm();

  const openCreate = () => {
    setEditing(null);
    setSaveError('');
    form.resetFields();
    setModalOpen(true);
  };

  const openEdit = (record) => {
    setSaveError('');
    form.resetFields();
    setEditing(record);
    const values = {};
    formFields.forEach((field) => {
      values[field.name] = record?.[field.source || field.name];
    });
    form.setFieldsValue(values);
    setModalOpen(true);
  };

  const submit = async (values) => {
    if (saving) return;
    setSaveError('');
    setSaving(true);
    try {
      if (editing && onUpdate) await onUpdate(editing, values);
      else if (onCreate) await onCreate(values);
      message.success(editing ? `${title} bijgewerkt.` : `${title} aangemaakt.`);
      setModalOpen(false);
      setEditing(null);
      form.resetFields();
      await refresh();
    } catch (err) {
      setSaveError(formatApiError(err, `${title} opslaan mislukt. Je invoer blijft bewaard.`));
    } finally {
      setSaving(false);
    }
  };

  const dataColumns = [
    ...columns,
    ...((canEdit || canDelete) ? [{
      title: "Acties",
      width: 170,
      render: (_, record) => (
        <div className="rw-inline-actions">
          {canEdit && <Button size="small" icon={<EditOutlined />} onClick={() => openEdit(record)}>Wijzig</Button>}
          {canDelete && onDelete && (
            <Popconfirm title="Verwijderen?" onConfirm={async () => {
              try {
                await onDelete(record);
                message.success(`${title} verwijderd.`);
                await refresh();
              } catch (err) {
                message.error(err?.response?.data?.message || err?.response?.data || err?.message || "Verwijderen mislukt.");
              }
            }}>
              <Button size="small" danger icon={<DeleteOutlined />}>Verwijderen</Button>
            </Popconfirm>
          )}
        </div>
      ),
    }] : []),
  ];

  return (
    <Card className="rw-setting-card rw-masterdata-card">
      <div className="rw-setting-card-head">
        <div className="rw-setting-icon">{icon}</div>
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
      <div className="rw-masterdata-toolbar">
        <Tag>{items.length} items</Tag>
        {canCreate ? <Button size="small" type="primary" icon={<PlusOutlined />} onClick={openCreate}>Nieuw</Button> : endpointTag("Alleen bekijken", "warning")}
      </div>
      {limitation && <div className="rw-readonly-note">{limitation}</div>}
      <Table
        size="small"
        rowKey={(record) => getEntityId(record, rowKey) || JSON.stringify(record)}
        dataSource={items}
        columns={dataColumns}
        pagination={{pageSize: 10, hideOnSinglePage: true}}
        scroll={{x: 420}}
        locale={{ emptyText: "Geen data gevonden" }}
        className="rw-masterdata-table"
      />
      <Modal
        className="rw-dossier-modal"
        title={editing ? `${title} wijzigen` : `${title} aanmaken`}
        open={modalOpen}
        onCancel={() => { if (!saving) setModalOpen(false); }}
        closable={!saving}
        keyboard={!saving}
        maskClosable={false}
        footer={null}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={submit} disabled={saving}>
          {saveError && <Alert type="error" showIcon message="Opslaan niet gelukt" description={saveError} style={{marginBottom: 16}} />}
          {formFields.map((field) => (
            <Form.Item key={field.name} label={field.label} name={field.name} rules={field.rules || (field.required ? [{ required: true, message: `${field.label} is verplicht.` }] : [])}>
              {field.type === "select" ? (
                <Select allowClear showSearch optionFilterProp="label" options={field.options || []} notFoundContent="Geen keuzes beschikbaar" />
              ) : <Input />}
            </Form.Item>
          ))}
          <div className="rw-modal-actions">
            <Button onClick={() => setModalOpen(false)}>Annuleren</Button>
            <Button type="primary" htmlType="submit" loading={saving}>Opslaan</Button>
          </div>
        </Form>
      </Modal>
    </Card>
  );
}

export default function WorkspaceSettingsPage() {
  const { data, loading, error, refresh, context } = useRecruitmentWorkspaceData();

  const departmentOptions = useMemo(() => (data.departments || []).map((department) => ({
    value: getEntityId(department, ["departmentId", "id"]),
    label: labelFor(department, ["departmentName", "name"]),
  })).filter((option) => option.value), [data.departments]);
  const sectorOptions = useMemo(() => (data.sectors || []).map(sector => ({value: sector.sectorId || sector.id, label: sector.sectorName || sector.name})).filter(item => item.value), [data.sectors]);

  const settingsCards = [
    {
      title: "Workflow / RecruitPro",
      icon: <BranchesOutlined />,
      description: "Volledig beheer van RDM Workflows en stages staat in de aparte Workflows-module.",
      custom: (
        <Card className="rw-setting-card rw-masterdata-card">
          <div className="rw-setting-card-head"><div className="rw-setting-icon"><BranchesOutlined /></div><div><h3>Workflows</h3><p>Beheer de stappen en publicatie van je recruitmentprocessen.</p></div></div>
          <div className="rw-masterdata-toolbar"><Tag>{data.workflows.length} workflows</Tag></div>
          <Table
            size="small"
            rowKey={(record) => record.recruitmentProcessId}
            dataSource={data.workflows.slice(0, 8)}
            columns={[{ title: "Workflow", dataIndex: "name" }, { title: "Status", render: (_, item) => item.publishInd ? <Tag color="green">Gepubliceerd</Tag> : <Tag>Concept</Tag> }]}
            pagination={false}
          />
          <div className="rw-setting-action"><Link to="/recruitment-workspace/workflows"><Button type="primary">Workflows beheren</Button></Link></div>
        </Card>
      ),
    },
    {
      title: "Afdelingen",
      icon: <ApartmentOutlined />,
      description: "De afdelingen die je gebruikt bij functies en contactpersonen.",
      items: data.departments,
      rowKey: ["departmentId", "id"],
      canCreate: true,
      canEdit: true,
      columns: [
        { title: "Afdeling", render: (_, item) => labelFor(item, ["departmentName", "name"]) },
        { title: "Sector", render: (_, item) => item.sectorName || item.sectorId || "-" },
      ],
      formFields: [
        { name: "departmentName", label: "Afdeling", required: true, source: "departmentName" },
        { name: "sectorId", label: "Sector", type: "select", options: sectorOptions, source: "sectorId" },
      ],
      onCreate: (values) => rdmRecruitmentApi.createDepartment({ ...values, sectorName: sectorOptions.find(item => item.value === values.sectorId)?.label || '' }, context),
      onUpdate: (record, values) => rdmRecruitmentApi.updateDepartment({ ...record, ...values, sectorName: sectorOptions.find(item => item.value === values.sectorId)?.label || (values.sectorId === record.sectorId ? record.sectorName : '') }),
    },
    {
      title: "Functies",
      icon: <ToolOutlined />,
      description: "Beheer functies en koppel ze aan een afdeling.",
      items: data.roles,
      rowKey: ["roleTypeId", "designationTypeId", "id"],
      canCreate: true,
      canEdit: true,
      canDelete: true,
      columns: [
        { title: "Rol", render: (_, item) => labelFor(item, ["roleType", "designationType", "name"]) },
        { title: "Afdeling", render: (_, item) => item.departmentName || departmentOptions.find(option => option.value === item.departmentId)?.label || "-" },
      ],
      formFields: [
        { name: "roleType", label: "Rol", required: true, source: "roleType" },
        { name: "departmentId", label: "Afdeling", type: "select", options: departmentOptions, source: "departmentId" },
      ],
      onCreate: (values) => rdmRecruitmentApi.createRole(values, context),
      onUpdate: (record, values) => rdmRecruitmentApi.updateRole({ ...record, ...values }),
      onDelete: (record) => rdmRecruitmentApi.deleteRole(getEntityId(record, ["roleTypeId", "id"])),
    },
    {
      title: "Opleidingstypen",
      icon: <DatabaseOutlined />,
      description: "De opleidingstypen die je kunt kiezen in een talentdossier.",
      items: data.educationTypes,
      rowKey: ["educationTypeId", "id"],
      canCreate: true,
      canEdit: true,
      columns: [{ title: "Opleidingstype", render: (_, item) => labelFor(item, ["educationType", "name"]) }],
      formFields: [{ name: "educationType", label: "Opleidingstype", required: true, source: "educationType" }],
      onCreate: (values) => rdmRecruitmentApi.createEducationType(values),
      onUpdate: (record, values) => rdmRecruitmentApi.updateEducationType({ ...record, ...values }),
    },
    {
      title: "Documenttypen",
      icon: <FileTextOutlined />,
      description: "Documenttypen voor cv's en andere dossierdocumenten.",
      items: data.documentTypes,
      rowKey: ["documentTypeId", "id"],
      canCreate: true,
      canEdit: true,
      columns: [{ title: "Documenttype", render: (_, item) => labelFor(item, ["documentTypeName", "name"]) }],
      formFields: [{ name: "documentTypeName", label: "Documenttype", required: true, source: "documentTypeName" }],
      onCreate: (values) => rdmRecruitmentApi.createDocumentType(values),
      onUpdate: (record, values) => rdmRecruitmentApi.updateDocumentType({ ...record, ...values }),
      limitation: "Documenttypen kunnen hier worden toegevoegd en gewijzigd.",
    },
    {
      title: "Skills",
      icon: <DatabaseOutlined />,
      description: "Skills worden gelezen uit de bestaande RDM skill-bron en gebruikt in vacatures en talenten.",
      items: data.skills,
      rowKey: ["skillSetDetailsId", "definationId", "id"],
      columns: [{ title: "Skill", render: (_, item) => labelFor(item, ["skillName", "definationName", "name"]) }],
      limitation: <Link to="/recruitment-workspace/skills">Vaardigheden beheren</Link>,
    },
    {
      title: "Users / Recruiters",
      icon: <TeamOutlined />,
      description: "Beschikbare recruiters voor het toewijzen van werk.",
      items: data.recruiters,
      rowKey: ["employeeId", "userId", "id"],
      columns: [
        { title: "Recruiter", render: (_, item) => item.fullName || item.employeeName || [item.firstName, item.lastName].filter(Boolean).join(" ") || item.emailId || "-" },
        { title: "Email", render: (_, item) => item.emailId || item.email || "-" },
      ],
      limitation: "Gebruikers en hun toegangsrechten worden via gebruikersbeheer geregeld.",
    },
    {
      title: "Vendors / Partners",
      icon: <BankOutlined />,
      description: "Vendors/partners worden gelezen uit RDM en gebruikt bij vacaturevelden indien beschikbaar.",
      items: data.partners,
      rowKey: ["partnerId", "vendorId", "id"],
      columns: [
        { title: "Partner", render: (_, item) => item.partnerName || item.vendorName || item.name || "-" },
        { title: "Email", render: (_, item) => item.emailId || item.email || "-" },
      ],
      limitation: <Link to="/recruitment-workspace/vendors">Partners beheren</Link>,
    },
    {
      title: "Customers",
      icon: <BankOutlined />,
      description: "Klanten kunnen binnen Recruitment 2.0 worden aangemaakt en beheerd via de klantenmodule.",
      items: data.customers,
      rowKey: ["customerId", "id"],
      columns: [
        { title: "Klant", render: (_, item) => item.name || item.customerName || item.companyName || "-" },
        { title: "Email", render: (_, item) => item.email || item.emailId || "-" },
      ],
      limitation: <span>Beheer via <Link to="/recruitment-workspace/customers">Recruitment 2.0 klanten</Link>.</span>,
    },
  ];

  return (
    <WorkspaceLayout
      title="Beheer"
      subtitle="Beheer afdelingen, functies en andere instellingen voor recruitment."
      actions={<Button icon={<ReloadOutlined />} onClick={refresh}>Vernieuwen</Button>}
    >
      {loading ? <Spin /> : error ? <div className="rw-error-state">{String(error)}</div> : (
        <section className="rw-settings-grid wide">
          {settingsCards.map((section) => section.custom || (
            <MasterdataCard
              key={section.title}
              title={section.title}
              icon={section.icon}
              description={section.description}
              items={section.items}
              columns={section.columns}
              rowKey={section.rowKey}
              canCreate={section.canCreate}
              canEdit={section.canEdit}
              canDelete={section.canDelete}
              onCreate={section.onCreate}
              onUpdate={section.onUpdate}
              onDelete={section.onDelete}
              formFields={section.formFields}
              limitation={section.limitation}
              refresh={refresh}
            />
          ))}
        </section>
      )}
    </WorkspaceLayout>
  );
}
