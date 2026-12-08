import { useCallback, useEffect, useState } from "react";
import dayjs from "dayjs";
import { Alert, Button, Empty, Form, Input, Spin, Switch, Table, Tag, message } from "antd";
import { ReloadOutlined } from "@ant-design/icons";
import WorkspaceLayout from "../components/WorkspaceLayout";
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { formatApiError, normalizeArray, rdmRecruitmentApi } from "../services/rdmRecruitmentApi";
import useT from "../../../Language/useT";

// Each source is loaded on its own so one failing backend call does not hide the rest.
const settle = async (promise) => {
  try { return { value: await promise }; } catch (error) { return { error }; }
};

export default function JobBoardsPage() {
  const t = useT();
  const { context } = useRecruitmentWorkspaceData();
  const [state, setState] = useState({ loading: true });
  const [saving, setSaving] = useState(false);
  const [form] = Form.useForm();

  const load = useCallback(async () => {
    if (!context.organizationId) return;
    setState((current) => ({ ...current, loading: true }));
    const [boards, credentials, features, published] = await Promise.all([
      settle(rdmRecruitmentApi.fetchJobBoards()),
      settle(rdmRecruitmentApi.fetchMonsterCredentials(context.organizationId)),
      settle(rdmRecruitmentApi.fetchAdvanceFeatures(context.organizationId)),
      settle(rdmRecruitmentApi.fetchPublishedJobs(context.organizationId)),
    ]);
    const credential = normalizeArray(credentials.value)[0] || (credentials.value && !Array.isArray(credentials.value) ? credentials.value : null);
    setState({ loading: false, boards, credential, credentialsError: credentials.error, features, published });
  }, [context.organizationId]);

  useEffect(() => { load(); }, [load]);

  const saveCredentials = async (values) => {
    if (saving) return;
    setSaving(true);
    try {
      await rdmRecruitmentApi.saveMonsterCredentials({ OrgId: context.organizationId, userId: context.userId, userName: values.userName, password: values.password, monsterInd: values.monsterInd !== false });
      message.success(t("Koppeling opgeslagen."));
      form.setFieldValue("password", "");
      await load();
    } catch (err) {
      message.error(formatApiError(err, t("Koppeling opslaan mislukt. Je invoer is behouden.")));
    } finally {
      setSaving(false);
    }
  };

  const failed = (part) => part?.error && <Alert type="error" showIcon message={formatApiError(part.error, t("Dit onderdeel kon niet worden geladen."))} />;

  return (
    <WorkspaceLayout
      title={t("Jobboards")}
      subtitle={t("Koppel vacaturesites en bekijk wat er gepubliceerd is.")}
      actions={<Button icon={<ReloadOutlined />} onClick={load}>{t("Vernieuwen")}</Button>}
    >
      {state.loading ? <Spin /> : (
        <section className="rw-dashboard-grid">
          <div>
            <div className="rw-panel">
              <div className="rw-panel-header compact"><div><h2>{t("Beschikbare jobboards")}</h2><p>{t("Beschikbare publicatiekanalen voor je vacatures.")}</p></div></div>
              {failed(state.boards) || (normalizeArray(state.boards.value).length ? (
                <Table size="small" pagination={false} rowKey={(row) => row.monsterBoardId || row.jobBoardName} dataSource={normalizeArray(state.boards.value)}
                  columns={[{ title: t("Jobboard"), dataIndex: "jobBoardName" }, { title: t("Testbord-ID"), dataIndex: "testBoardId", render: (value) => value || "—" }]} />
              ) : <Empty description={t("Geen jobboards beschikbaar")} />)}
            </div>
            <div className="rw-panel">
              <div className="rw-panel-header compact"><div><h2>{t("Gepubliceerde vacatures")}</h2><p>{t("Publicaties via geavanceerde functies.")}</p></div></div>
              {failed(state.published) || (normalizeArray(state.published.value).length ? (
                <Table size="small" pagination={{ pageSize: 8 }} rowKey={(row) => row.advanceFeatureId || JSON.stringify(row)} dataSource={normalizeArray(state.published.value)}
                  columns={[
                    { title: t("Type"), dataIndex: "type", render: (value) => value || "—" },
                    { title: t("Website"), dataIndex: "website", render: (value) => value || "—" },
                    { title: t("Aangemaakt op"), dataIndex: "creationDate", render: (value) => (value ? dayjs(value).format("DD-MM-YYYY") : "—") },
                    { title: t("Status"), render: (_, row) => <Tag color={row.inactiveDate ? undefined : "green"}>{t(row.inactiveDate ? "Inactief" : "Actief")}</Tag> },
                  ]} />
              ) : <Empty description={t("Nog niets gepubliceerd")} />)}
            </div>
          </div>
          <div>
            <div className="rw-panel">
              <div className="rw-panel-header compact"><div><h2>{t("Monster-koppeling")}</h2><p>{t("Inloggegevens voor publiceren op Monster.")}</p></div></div>
              {state.credential?.userName
                ? <Alert type="success" showIcon message={t("Gekoppeld als {name}", { name: state.credential.userName })} style={{ marginBottom: 16 }} />
                : <Alert type="info" showIcon message={t("Nog niet gekoppeld")} style={{ marginBottom: 16 }} />}
              <Form form={form} layout="vertical" disabled={saving} onFinish={saveCredentials} initialValues={{ userName: state.credential?.userName, monsterInd: state.credential?.monsterInd !== false }}>
                <Form.Item label={t("Gebruikersnaam")} name="userName" rules={[{ required: true, message: t("Vul een gebruikersnaam in.") }]}><Input autoComplete="off" /></Form.Item>
                <Form.Item label={t("Wachtwoord")} name="password" rules={[{ required: true, message: t("Vul een wachtwoord in.") }]}><Input.Password autoComplete="new-password" /></Form.Item>
                <Form.Item label={t("Actief")} name="monsterInd" valuePropName="checked"><Switch /></Form.Item>
                <Button type="primary" htmlType="submit" loading={saving}>{t("Koppeling opslaan")}</Button>
              </Form>
            </div>
            <div className="rw-panel">
              <div className="rw-panel-header compact"><div><h2>{t("Geavanceerde functies")}</h2></div></div>
              {failed(state.features) || (normalizeArray(state.features.value).length ? (
                <ul className="stw-plain-list">{normalizeArray(state.features.value).map((item) => <li key={item.advanceFeatureId || item.type}>{item.type || "—"}{item.website ? ` · ${item.website}` : ""}</li>)}</ul>
              ) : <Empty description={t("Geen functies ingeschakeld")} />)}
            </div>
          </div>
        </section>
      )}
    </WorkspaceLayout>
  );
}
