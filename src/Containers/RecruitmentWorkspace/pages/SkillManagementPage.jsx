import { useMemo, useState } from "react";
import { Button, Card, Empty, Form, Input, Modal, Space, Spin, Table, Tag, message } from "antd";
import { EditOutlined, PlusOutlined, ReloadOutlined, SearchOutlined } from "@ant-design/icons";
import WorkspaceLayout from "../components/WorkspaceLayout";
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { formatApiError, getEntityId, getEntityName, normalizeArray, rdmRecruitmentApi } from "../services/rdmRecruitmentApi";

const skillName = (record) => record?.name || record?.skillName || record?.definationName || getEntityName(record, "Skill");

export default function SkillManagementPage() {
  const { data, loading, error, refresh, context } = useRecruitmentWorkspaceData();
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form] = Form.useForm();

  const skills = useMemo(() => {
    const q = query.trim().toLowerCase();
    return normalizeArray(data.skills).filter((item) => !q || skillName(item).toLowerCase().includes(q));
  }, [data.skills, query]);

  const openCreate = () => {
    setEditing(null);
    form.resetFields();
    setModalOpen(true);
  };

  const openEdit = (record) => {
    setEditing(record);
    form.setFieldsValue({ name: skillName(record) });
    setModalOpen(true);
  };

  const submit = async (values) => {
    setSaving(true);
    try {
      if (editing) await rdmRecruitmentApi.updateSkill({ ...editing, ...values });
      else await rdmRecruitmentApi.createSkill(values, context);
      message.success(editing ? "Skill bijgewerkt." : "Skill aangemaakt.");
      setModalOpen(false);
      setEditing(null);
      form.resetFields();
      await refresh();
    } catch (err) {
      message.error(formatApiError(err, "Skill opslaan mislukt."));
    } finally {
      setSaving(false);
    }
  };

  const columns = [
    { title: "Skill", render: (_, item) => <strong>{skillName(item)}</strong> },
    { title: "Definition ID", render: (_, item) => getEntityId(item, ["definationId", "id"]) || "-" },
    { title: "Candidate skill ID", render: (_, item) => getEntityId(item, ["skillSetDetailsId", "skillId"]) || "-" },
    { title: "Bron", render: (_, item) => item.definationId ? <Tag color="green">Global library</Tag> : <Tag>Skill set</Tag> },
    {
      title: "Acties",
      width: 130,
      render: (_, item) => (
        <Space>
          <Button size="small" icon={<EditOutlined />} onClick={() => openEdit(item)}>Wijzig</Button>
        </Space>
      ),
    },
  ];

  return (
    <WorkspaceLayout
      title="Skills"
      subtitle="Beheer de vaardigheden die je gebruikt voor vacatures, talenten en partners."
      actions={<Space><Button icon={<ReloadOutlined />} onClick={refresh}>Vernieuwen</Button><Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>Skill toevoegen</Button></Space>}
    >
      <section className="rw-panel">
        <div className="rw-panel-header">
          <div>
            <h2>Skill library</h2>
            <p>Voeg vaardigheden toe of pas hun naam aan.</p>
          </div>
          <Tag>{skills.length} skills</Tag>
        </div>
        <Input className="rw-search-input" prefix={<SearchOutlined />} placeholder="Zoek skill" value={query} onChange={(event) => setQuery(event.target.value)} />
        {loading ? <Spin /> : error ? <div className="rw-error-state">{String(error)}</div> : skills.length ? (
          <Table rowKey={(record) => getEntityId(record, ["definationId", "skillSetDetailsId", "id"]) || skillName(record)} columns={columns} dataSource={skills} pagination={{ pageSize: 12 }} />
        ) : <Empty description="Geen skills gevonden" />}
      </section>

      <Card className="rw-panel rw-readonly-note">
        <strong>Vaardigheden beheren</strong>
        <p>Globale vaardigheden kun je toevoegen en bewerken. Je kunt vaardigheden per talent verwijderen op de talentkaart.</p>
      </Card>

      <Modal title={editing ? "Skill wijzigen" : "Skill toevoegen"} open={modalOpen} onCancel={() => setModalOpen(false)} footer={null} destroyOnClose>
        <Form form={form} layout="vertical" onFinish={submit}>
          <Form.Item label="Skill" name="name" rules={[{ required: true, message: "Skill is verplicht." }]}>
            <Input placeholder="Bijv. React, Java, Sales" />
          </Form.Item>
          <div className="rw-modal-actions">
            <Button onClick={() => setModalOpen(false)}>Annuleren</Button>
            <Button type="primary" htmlType="submit" loading={saving}>Opslaan</Button>
          </div>
        </Form>
      </Modal>
    </WorkspaceLayout>
  );
}
