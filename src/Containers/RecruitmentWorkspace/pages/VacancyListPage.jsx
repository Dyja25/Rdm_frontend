import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import dayjs from "dayjs";
import { Button, Empty, Input, Progress, Select, Spin, Table, Tag } from "antd";
import { PlusCircleOutlined, ReloadOutlined } from "@ant-design/icons";
import WorkspaceLayout from "../components/WorkspaceLayout";
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { workflowOptions } from "../services/workspaceUi";
import useT from "../../../Language/useT";

const isClosed = (vacancy) => Boolean(vacancy.closeInd) || String(vacancy.status || "").toLowerCase() === "closed";
const formatDate = (value) => (value ? dayjs(value).format("DD-MM-YYYY") : "—");
const daysUntil = (value) => (value ? dayjs(value).startOf("day").diff(dayjs().startOf("day"), "day") : null);

// Rate as delivered by the requirement list (formerly the separate "Aanvragen" page).
const formatRate = (vacancy) => {
  const amount = Number(vacancy.billing);
  if (!Number.isFinite(amount) || amount <= 0) return "—";
  return new Intl.NumberFormat("nl-NL", { style: "currency", currency: vacancy.currency || "EUR", maximumFractionDigits: 2 }).format(amount);
};

export default function VacancyListPage() {
  const t = useT();
  const { data, loading, error, refresh } = useRecruitmentWorkspaceData();
  const [search, setSearch] = useState("");
  const [workflowId, setWorkflowId] = useState("all");
  const [statusFilter, setStatusFilter] = useState("open");
  const workflows = workflowOptions(data.workflows);

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase().replace(/\s+/g, " ");
    return data.requirements.filter((vacancy) => {
      const text = `${vacancy.title || ""} ${vacancy.jobOrder || ""} ${vacancy.customerName || ""} ${vacancy.opportunityName || ""} ${vacancy.recruitOwner || ""}`.toLowerCase();
      const searchMatch = !query || text.includes(query);
      const workflowMatch = workflowId === "all" || String(vacancy.workflowId) === String(workflowId);
      const closed = isClosed(vacancy);
      const statusMatch = statusFilter === "all" || (statusFilter === "closed" ? closed : !closed);
      return searchMatch && workflowMatch && statusMatch;
    });
  }, [data.requirements, search, workflowId, statusFilter]);

  const vacancySummary = useMemo(() => {
    const open = data.requirements.filter((item) => !isClosed(item));
    const closed = data.requirements.length - open.length;
    const positions = open.reduce((sum, item) => sum + Number(item.positions || item.number || 0), 0);
    const withWorkflow = open.filter((item) => item.workflowId || item.recruitmentProcessId).length;
    return [
      { label: t("Open vacatures"), value: open.length, hint: t("Actieve vacatures") },
      { label: t("Open posities"), value: positions, hint: t("Nog te vullen") },
      { label: t("Met workflow"), value: withWorkflow, hint: t("Workflow gekoppeld") },
      { label: t("Gesloten"), value: closed, hint: t("Historie blijft vindbaar") },
    ];
  }, [data.requirements, t]);

  const columns = [
    {
      title: t("Vacature"),
      dataIndex: "title",
      render: (value, record) => (
        <div className="stw-cell-stack">
          <Link to={`/recruitment-workspace/vacatures/${record.recruitmentId || record.id}`}>{value}</Link>
          <small>{[record.jobOrder, record.category, record.type].filter(Boolean).join(" · ") || "—"}</small>
        </div>
      ),
    },
    { title: t("Klant / opportunity"), render: (_, record) => record.customerName || record.opportunityName || "—" },
    {
      title: t("Voortgang"),
      render: (_, record) => {
        const total = Number(record.positions || record.number || 0);
        const filled = Number(record.onBoardNo || 0);
        const percent = total ? Math.min(100, Math.round((filled / total) * 100)) : 0;
        return (
          <div className="stw-cell-stack stw-progress-cell">
            <small>{t("{filled} van {total} posities", { filled, total })}</small>
            <Progress percent={percent} showInfo={false} size="small" strokeColor="#45BD88" trailColor="#EEF1F6" aria-label={t("{filled} van {total} posities", { filled, total })} />
          </div>
        );
      },
    },
    { title: t("Tarief"), render: (_, record) => formatRate(record) },
    { title: t("Recruiter"), render: (_, record) => record.recruitOwner || record.ownerName || "—" },
    { title: t("Workflow"), render: (_, record) => (record.workflowName || record.workflowId ? (record.workflowName || t("Gekoppeld")) : <span className="stw-text-danger">{t("Geen workflow")}</span>) },
    { title: t("Periode"), render: (_, record) => `${formatDate(record.avilableDate || record.availableDate)} – ${formatDate(record.endDate)}` },
    {
      title: t("Sluitdatum"),
      dataIndex: "closeByDate",
      render: (value, record) => {
        const days = daysUntil(value);
        const urgent = !isClosed(record) && days !== null && days <= 7;
        return <span className={urgent ? "stw-text-danger" : undefined}>{formatDate(value)}</span>;
      },
    },
    {
      title: t("Status"),
      render: (_, record) => {
        if (isClosed(record)) return <Tag>{t("Gesloten")}</Tag>;
        if (!record.workflowId && !record.recruitmentProcessId) return <Tag color="red">{t("Actie nodig")}</Tag>;
        return <Tag color="blue">{t("Open")}</Tag>;
      },
    },
  ];

  return (
    <WorkspaceLayout
      title={t("Vacatures")}
      subtitle={t("Zoek en beheer je vacatures, posities en voortgang per klant.")}
      actions={<><Button icon={<ReloadOutlined />} onClick={refresh}>{t("Vernieuwen")}</Button><Link to="/recruitment-workspace/vacatures/new"><Button type="primary" icon={<PlusCircleOutlined />}>{t("Nieuwe vacature")}</Button></Link></>}
    >
      <section className="rw-workbench-strip">
        {vacancySummary.map((item) => (
          <div key={item.label}>
            <span>{item.label}</span>
            <strong aria-label={loading ? t("Bezig met laden") : undefined}>{loading || error ? "—" : item.value}</strong>
            <small>{item.hint}</small>
          </div>
        ))}
      </section>
      <section className="rw-panel">
        <div className="rw-filter-bar">
          <Input.Search placeholder={t("Zoek op vacature, klant, recruiter of job-ID")} value={search} onChange={(event) => setSearch(event.target.value)} allowClear aria-label={t("Zoeken")} />
          <Select value={workflowId} onChange={setWorkflowId} options={[{ value: "all", label: t("Alle workflows") }, ...workflows]} className="rw-filter-select" aria-label={t("Workflow")} />
          <Select value={statusFilter} onChange={setStatusFilter} options={[{ value: "open", label: t("Open vacatures") }, { value: "closed", label: t("Gesloten vacatures") }, { value: "all", label: t("Alle statussen") }]} className="rw-filter-select" aria-label={t("Status")} />
        </div>
        {loading ? <Spin /> : error ? <div className="rw-error-state">{String(error)}</div> : rows.length ? (
          <Table rowKey={(record) => record.recruitmentId || record.id} columns={columns} dataSource={rows} pagination={{ pageSize: 10 }} scroll={{ x: 1100 }} />
        ) : <Empty description={t("Geen vacatures gevonden")} />}
      </section>
    </WorkspaceLayout>
  );
}
