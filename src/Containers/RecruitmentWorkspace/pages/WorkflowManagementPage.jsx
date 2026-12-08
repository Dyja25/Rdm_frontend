import { useEffect, useMemo, useState } from "react";
import { Alert, Button, Empty, Form, Input, InputNumber, Modal, Popconfirm, Spin, Table, Tag, message } from "antd";
import { PlusOutlined, ReloadOutlined, SaveOutlined, DeleteOutlined } from "@ant-design/icons";
import WorkspaceLayout from "../components/WorkspaceLayout";
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { rdmRecruitmentApi, extractCreatedId, formatApiError } from "../services/rdmRecruitmentApi";
import { stagesForWorkflow } from "../services/workspaceUi";

export default function WorkflowManagementPage() {
  const { data, loading, error, refresh, context } = useRecruitmentWorkspaceData();
  const [selectedWorkflowId, setSelectedWorkflowId] = useState(undefined);
  const [stageModalOpen, setStageModalOpen] = useState(false);
  const [workflowModalOpen, setWorkflowModalOpen] = useState(false);
  const [editingStage, setEditingStage] = useState(null);
  const [workflowForm] = Form.useForm();
  const [stageForm] = Form.useForm();
  const [saving, setSaving] = useState(false);
  const [draftId, setDraftId] = useState(null);
  const [savedStageCount, setSavedStageCount] = useState(0);
  const [mutationId, setMutationId] = useState(null);
  const [stages, setStages] = useState([]);
  const [stageLoading, setStageLoading] = useState(false);
  const [stageError, setStageError] = useState("");
  useEffect(() => {
    let active = true;
    setStages([]); setStageError("");
    if (!selectedWorkflowId) return;
    setStageLoading(true);
    rdmRecruitmentApi.fetchWorkflowStages(selectedWorkflowId).then(rows => {
      if (active) setStages(rows);
    }).catch(err => { if (active) setStageError(formatApiError(err)); }).finally(() => { if (active) setStageLoading(false); });
    return () => { active = false; };
  }, [selectedWorkflowId, data.stages]);

  useEffect(() => {
    if (!selectedWorkflowId && data.workflows[0]) setSelectedWorkflowId(data.workflows[0].recruitmentProcessId);
  }, [data.workflows, selectedWorkflowId]);

  const selectedWorkflow = useMemo(() => data.workflows.find((workflow) => String(workflow.recruitmentProcessId) === String(selectedWorkflowId)), [data.workflows, selectedWorkflowId]);


  const createWorkflow = async (values) => {
    setSaving(true);
    try {
      let workflowId = draftId;
      if (!workflowId) {
        const result = await rdmRecruitmentApi.createWorkflow(values, context.organizationId);
        workflowId = extractCreatedId(result, ["recruitmentProcessId"]);
        if (!workflowId) throw new Error("De server heeft geen workflow-ID teruggegeven. Controleer het overzicht voordat je opnieuw opslaat.");
        setDraftId(workflowId);
      }
      for (let index = savedStageCount; index < values.stages.length; index++) {
        await rdmRecruitmentApi.createWorkflowStage({ ...values.stages[index], stageName: values.stages[index].stageName.trim(), recruitmentProcessId: workflowId, organizationId: context.organizationId });
        setSavedStageCount(index + 1);
      }
      message.success("Workflow en fasen aangemaakt. Controleer hieronder de beschikbaarheid.");
      setSelectedWorkflowId(workflowId);
      setWorkflowModalOpen(false);
      setDraftId(null);
      setSavedStageCount(0);
      workflowForm.resetFields();
      await refresh();
    } catch (err) {
      const errorMessage = err?.response?.data?.message || err?.response?.data || err?.message || "Workflow aanmaken mislukt.";
      message.error(draftId ? `Workflow bestaat al; alleen resterende fasen worden bij opnieuw opslaan toegevoegd. ${String(errorMessage)}` : String(errorMessage));
    } finally {
      setSaving(false);
    }
  };

  const saveStage = async (values) => {
    if (!selectedWorkflowId) return message.error("Selecteer eerst een workflow.");
    setSaving(true);
    try {
      if (editingStage) {
        await rdmRecruitmentApi.updateWorkflowStage({
          stageId: editingStage.stageId,
          stageName: values.stageName,
          probability: values.probability,
          days: values.days,
        });
        message.success("Stage bijgewerkt.");
      } else {
        await rdmRecruitmentApi.createWorkflowStage({
          stageName: values.stageName,
          probability: values.probability,
          days: values.days,
          recruitmentProcessId: selectedWorkflowId,
          organizationId: context.organizationId,
        });
        message.success("Stage aangemaakt.");
      }
      setStageModalOpen(false);
      setEditingStage(null);
      stageForm.resetFields();
      await refresh();
    } catch (err) {
      const errorMessage = err?.response?.data?.message || err?.response?.data || err?.message || "Stage opslaan mislukt.";
      message.error(String(errorMessage));
    } finally {
      setSaving(false);
    }
  };

  const toggleWorkflow = async (workflow) => {
    setMutationId(workflow.recruitmentProcessId);
    try {
      await rdmRecruitmentApi.toggleWorkflowPublish({ recruitmentProcessId: workflow.recruitmentProcessId, publishInd: workflow.publishInd ? false : true });
      message.success(workflow.publishInd ? "Workflow gedeactiveerd." : "Workflow gepubliceerd.");
      await refresh();
    } catch (err) {
      message.error(formatApiError(err, "Workflowstatus wijzigen mislukt."));
    } finally { setMutationId(null); }
  };

  const toggleStage = async (stage) => {
    setMutationId(stage.stageId);
    try {
      await rdmRecruitmentApi.toggleStagePublish({ stageId: stage.stageId, publishInd: stage.publishInd ? false : true });
      message.success(stage.publishInd ? "Stage gedeactiveerd." : "Stage gepubliceerd.");
      await refresh();
    } catch (err) {
      message.error(formatApiError(err, "Fasestatus wijzigen mislukt."));
    } finally { setMutationId(null); }
  };

  const openStageModal = (stage) => {
    setEditingStage(stage || null);
    stageForm.setFieldsValue(stage ? { stageName: stage.name, probability: stage.probability, days: stage.days } : { stageName: "", probability: 50, days: 0 });
    setStageModalOpen(true);
  };

  const workflowColumns = [
    { title: "Workflow", render: (_, workflow) => <Button type="link" onClick={() => setSelectedWorkflowId(workflow.recruitmentProcessId)}>{workflow.name}</Button> },
    { title: "Fasen", render: (_, workflow) => stagesForWorkflow(data.stages, workflow.recruitmentProcessId).length },
    { title: "Status", render: (_, workflow) => workflow.publishInd ? <Tag color="green">Gepubliceerd</Tag> : <Tag>Concept/inactief</Tag> },
    { title: "Actie", render: (_, workflow) => <Popconfirm title="Beschikbaarheid van deze workflow wijzigen?" onConfirm={() => toggleWorkflow(workflow)}><Button loading={mutationId === workflow.recruitmentProcessId}>{workflow.publishInd ? "Deactiveren" : "Publiceren"}</Button></Popconfirm> },
  ];

  const stageColumns = [
    { title: "Fase", dataIndex: "name" },
    { title: "Volgorde (0–100)", dataIndex: "probability" },
    { title: "Dagen", dataIndex: "days", render: (value) => value ?? "-" },
    { title: "Status", render: (_, stage) => stage.publishInd ? <Tag color="green">Gepubliceerd</Tag> : <Tag>Inactief</Tag> },
    { title: "Acties", render: (_, stage) => <div className="rw-inline-actions"><Button size="small" disabled={Boolean(mutationId)} onClick={() => openStageModal(stage)}>Bewerken</Button><Button size="small" loading={mutationId === stage.stageId} onClick={() => toggleStage(stage)}>{stage.publishInd ? "Deactiveren" : "Publiceren"}</Button></div> },
  ];

  return (
    <WorkspaceLayout
      title="Workflows"
      subtitle="Beheer workflows, fasen en publicatie."
      actions={<><Button icon={<ReloadOutlined />} onClick={refresh}>Vernieuwen</Button><Button type="primary" icon={<PlusOutlined />} onClick={() => setWorkflowModalOpen(true)}>Nieuwe workflow</Button></>}
    >
      {loading ? <Spin /> : error ? <div className="rw-error-state">{String(error)}</div> : (
        <>
        <Alert className="rdm-section-notice" type="info" showIcon message="Workflows bewaren je recruitmentproces" description="Maak een workflow met de gewenste fasen en beheer hieronder de beschikbaarheid. Gebruik Deactiveren als je een workflow niet meer wilt gebruiken; verwijderen wordt door RDM nog niet ondersteund." />
        <section className="rdm-workflow-grid">
          <div className="rw-panel">
            <div className="rw-panel-header compact"><h2>Workflow overzicht</h2></div>
            <Table rowKey={(record) => record.recruitmentProcessId} dataSource={data.workflows} columns={workflowColumns} pagination={false} scroll={{ x: 520 }} rowClassName={row => row.recruitmentProcessId === selectedWorkflowId ? "rdm-selected-row" : ""} />
          </div>
          <div className="rw-panel">
            <div className="rw-panel-header compact">
              <div><h2>{selectedWorkflow?.name || "Selecteer workflow"}</h2><p>Fasen van geselecteerde workflow</p></div>
              <Button icon={<PlusOutlined />} onClick={() => openStageModal()} disabled={!selectedWorkflowId}>Fase toevoegen</Button>
            </div>
            {stageError && <Alert type="error" showIcon message={stageError} />}
            <Table loading={stageLoading} rowKey={(record) => record.stageId} dataSource={stageError ? [] : stages} columns={stageColumns} pagination={false} scroll={{ x: 580 }} locale={{ emptyText: <Empty description="Voeg de eerste fase toe" /> }} />
          </div>
        </section>
        </>
      )}

      <Modal className="rdm-workflow-builder" title="Nieuwe workflow" width={780} open={workflowModalOpen} onCancel={() => { if (!saving) setWorkflowModalOpen(false); }} closable={!saving} maskClosable={false} footer={null}>
        <Form form={workflowForm} layout="vertical" onFinish={createWorkflow} initialValues={{ stages: [{ stageName: "Voorgesteld", probability: 25, days: 3 }, { stageName: "Gesprek", probability: 50, days: 7 }] }}>
          <p className="rdm-form-intro">Bepaal meteen de stappen die kandidaten doorlopen. Afgewezen en Geselecteerd worden automatisch door RDM toegevoegd.</p>
          {draftId && <Alert type="warning" showIcon message="Workflow is aangemaakt" description={`${savedStageCount} fasen opgeslagen. Opnieuw opslaan voegt alleen de resterende fasen toe. Je kunt dit venster ook sluiten en de fasen later in het overzicht aanvullen.`} />}
          <Form.Item label="Naam van de workflow" name="recruitmentProcessName" rules={[{ required: true, whitespace: true, message: "Vul een naam in." }]}><Input disabled={Boolean(draftId)} placeholder="Bijvoorbeeld: standaard werving" maxLength={100} /></Form.Item>
          <h3>Fasen in deze workflow</h3>
          <Form.List name="stages" rules={[{ validator: async (_, values) => { if (!values?.length) throw new Error("Voeg minstens één fase toe."); const names = values.map(stage => stage?.stageName?.trim().toLowerCase()); if (new Set(names).size !== names.length) throw new Error("Geef elke fase een unieke naam."); if (names.some(name => ["drop", "selected"].includes(name))) throw new Error("Drop en Selected worden automatisch toegevoegd."); } }]}>
            {(fields, { add, remove }, { errors }) => <>
              {fields.map((field, index) => <div className="rdm-stage-form-row" key={field.key}>
                <span className="rdm-stage-number">{index + 1}</span>
                <Form.Item label="Fasenaam" name={[field.name, "stageName"]} rules={[{ required: true, whitespace: true, message: "Vul een fase in." }]}><Input disabled={index < savedStageCount} placeholder="Bijvoorbeeld: eerste gesprek" /></Form.Item>
                <Form.Item label="Volgorde" name={[field.name, "probability"]} rules={[{ required: true, message: "Kies een volgorde." }]}><InputNumber disabled={index < savedStageCount} min={1} max={99} /></Form.Item>
                <Form.Item label="Dagen" name={[field.name, "days"]}><InputNumber disabled={index < savedStageCount} min={0} precision={0} /></Form.Item>
                <Button aria-label={`Fase ${index + 1} verwijderen`} icon={<DeleteOutlined />} disabled={Boolean(draftId) || fields.length === 1} onClick={() => remove(field.name)} />
              </div>)}
              <Form.ErrorList errors={errors} />
              <Button icon={<PlusOutlined />} onClick={() => add({ stageName: "", probability: Math.min(99, (fields.length + 1) * 20), days: 0 })}>Fase toevoegen</Button>
            </>}
          </Form.List>
          <div className="rdm-form-footer"><Button disabled={saving} onClick={() => setWorkflowModalOpen(false)}>Annuleren</Button><Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={saving}>{draftId ? "Resterende fasen opslaan" : "Workflow en fasen aanmaken"}</Button></div>
        </Form>
      </Modal>

      <Modal title={editingStage ? "Fase bewerken" : "Fase toevoegen"} open={stageModalOpen} onCancel={() => setStageModalOpen(false)} footer={null} destroyOnClose>
        <Form form={stageForm} layout="vertical" onFinish={saveStage}>
          <Form.Item label="Fasenaam" name="stageName" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item label="Volgorde (0–100)" name="probability" rules={[{ required: true }]}><InputNumber min={0} max={100} className="rw-full" /></Form.Item>
          <Form.Item label="Aantal dagen" name="days"><InputNumber min={0} className="rw-full" /></Form.Item>
          <Button type="primary" htmlType="submit" loading={saving}>Opslaan</Button>
        </Form>
      </Modal>
    </WorkspaceLayout>
  );
}
