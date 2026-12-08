import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Card, Input, Select, Spin, Tag, Tooltip, message } from "antd";
import { ClockCircleOutlined, PlayCircleOutlined, ReloadOutlined, SearchOutlined, UserOutlined } from "@ant-design/icons";
import { submissionState, submissionLabels } from "../services/recruitmentData";
import WorkspaceLayout from "../components/WorkspaceLayout";
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { buildStageUpdatePayload, normalizeSubmission, rdmRecruitmentApi } from "../services/rdmRecruitmentApi";
import { customerOptions, recruiterOptions, stagesForWorkflow, workflowOptions } from "../services/workspaceUi";
import StageActionModal from "../components/StageActionModal";
import useT from "../../../Language/useT";

const stageKey = (stage = {}) => String(stage.stageId || stage.name || "").toLowerCase();
const stageNameKey = (name = "") => String(name || "").trim().toLowerCase();
const compactDate = (value, locale = "nl-NL") => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toLocaleDateString(locale, { day: "2-digit", month: "short" });
};

export default function PipelineBoardPage() {
  const t = useT();
  const dateLocale = t("nl-NL");
  const { data, loading, error, refresh, context } = useRecruitmentWorkspaceData({ includeSubmissions: true });
  const [workflowId, setWorkflowId] = useState("all");
  const [vacancyId, setVacancyId] = useState("all");
  const [customerId, setCustomerId] = useState("all");
  const [recruiterId, setRecruiterId] = useState("all");
  const [actionRecord, setActionRecord] = useState(null);
  const [search, setSearch] = useState("");

  const vacancyOptions = data.requirements.map((vacancy) => ({ value: vacancy.recruitmentId, label: vacancy.title }));
  const workflowOpts = workflowOptions(data.workflows);
  const customerOpts = customerOptions(data.customers);
  const recruiterOpts = recruiterOptions(data.recruiters);

  const selectedVacancies = useMemo(() => data.requirements.filter((vacancy) => {
    const matchVacancy = vacancyId === "all" || String(vacancy.recruitmentId) === String(vacancyId);
    const matchWorkflow = workflowId === "all" || String(vacancy.workflowId) === String(workflowId);
    const matchCustomer = customerId === "all" || String(vacancy.customerId) === String(customerId);
    const vacancyRecruiters = Array.isArray(vacancy.recruitersId) ? vacancy.recruitersId : [];
    const matchRecruiter = recruiterId === "all" || vacancyRecruiters.map(String).includes(String(recruiterId)) || String(vacancy.ownerId || vacancy.recruiterId || "") === String(recruiterId);
    return matchVacancy && matchWorkflow && matchCustomer && matchRecruiter;
  }), [data.requirements, vacancyId, workflowId, customerId, recruiterId]);

  const activeWorkflowId = workflowId !== "all" ? workflowId : selectedVacancies[0]?.workflowId || data.workflows[0]?.recruitmentProcessId;
  const activeWorkflowIds = useMemo(() => {
    if (workflowId !== "all") return [workflowId];
    return Array.from(new Set(selectedVacancies.map((vacancy) => vacancy.workflowId).filter(Boolean).map(String)));
  }, [selectedVacancies, workflowId]);

  const stages = useMemo(() => {
    const stageMap = new Map();
    activeWorkflowIds.forEach((id) => {
      stagesForWorkflow(data.stages, id).forEach((stage) => {
        const key = stageNameKey(stage.name) || stageKey(stage);
        if (!stageMap.has(key)) stageMap.set(key, { ...stage, boardKey: key });
      });
    });
    if (!stageMap.size && activeWorkflowId) {
      stagesForWorkflow(data.stages, activeWorkflowId).forEach((stage) => stageMap.set(stageNameKey(stage.name) || stageKey(stage), { ...stage, boardKey: stageNameKey(stage.name) || stageKey(stage) }));
    }
    return Array.from(stageMap.values()).sort((a, b) => (a.sequence || a.probability || 0) - (b.sequence || b.probability || 0));
  }, [activeWorkflowId, activeWorkflowIds, data.stages]);

  const vacancyLookup = useMemo(() => Object.fromEntries(selectedVacancies.map((vacancy) => [String(vacancy.recruitmentId), vacancy])), [selectedVacancies]);
  const submissions = useMemo(() => {
    const talents = Object.fromEntries(data.candidates.map((candidate) => [candidate.candidateId, candidate]));
    return selectedVacancies.flatMap((vacancy) => (vacancy.submissions || []).map((item) => normalizeSubmission(item, vacancy, talents)));
  }, [selectedVacancies, data.candidates]);
  const searchTerm = search.trim().toLowerCase().replace(/\s+/g, ' ');
  const visibleSubmissions = useMemo(() => {
    if (!searchTerm) return submissions;
    return submissions.filter((item) => [
      item.talentName,
      item.vacancyTitle,
      item.customerName,
      item.stageName,
      item.status,
    ].filter(Boolean).join(" ").toLowerCase().replace(/\s+/g, ' ').includes(searchTerm));
  }, [searchTerm, submissions]);

  const boardMetrics = useMemo(() => ({
    vacancies: selectedVacancies.length,
    talents: visibleSubmissions.length,
    selected: visibleSubmissions.filter((item) => submissionState(item) === "selected").length,
    onboarding: visibleSubmissions.filter((item) => submissionState(item) === "onboarding").length,
    dropped: visibleSubmissions.filter((item) => submissionState(item) === "dropped").length,
  }), [selectedVacancies.length, visibleSubmissions]);

  const updateStage = async (record, stageId) => {
    try {
      const vacancy = selectedVacancies.find((item) => String(item.recruitmentId) === String(record.recruitmentId));
      await rdmRecruitmentApi.updateRecruitmentStage(buildStageUpdatePayload(record, stageId, vacancy));
      message.success(t("Fase bijgewerkt."));
      await refresh();
    } catch (err) {
      const errorMessage = err?.response?.data?.message || err?.response?.data || err?.message || t("Fase bijwerken mislukt.");
      message.error(String(errorMessage));
    }
  };

  const stageOptionsForRecord = (record) => {
    const vacancy = vacancyLookup[String(record.recruitmentId)];
    const workflowForRecord = record.recruitmentProcessId || vacancy?.workflowId || activeWorkflowId;
    const recordStages = stagesForWorkflow(data.stages, workflowForRecord);
    const source = recordStages;
    return source.map((item) => ({ value: item.stageId, label: item.name }));
  };

  const recordMatchesStage = (record, stage) => {
    const recordStageName = stageNameKey(record.stageName);
    if (stage.boardKey === "unassigned") return !stages.some((known) => recordMatchesStage(record, known));
    return Boolean(record.stageId && stage.stageId && String(record.stageId) === String(stage.stageId)) || Boolean(recordStageName && recordStageName === stageNameKey(stage.name));
  };

  const boardStages = visibleSubmissions.some((record) => !stages.some((stage) => recordMatchesStage(record, stage))) ? [...stages, { boardKey: "unassigned", name: t("Fase ontbreekt") }] : stages;

  const statusTag = (record) => {
    const state = submissionState(record);
    const colors = { dropped: "red", selected: "green", onboarding: "blue", interview: "purple" };
    return <Tag color={colors[state]}>{t(submissionLabels[state])}</Tag>;
  };

  const handleActionSaved = async () => {
    await refresh();
  };

  return (
    <WorkspaceLayout
      title={t("Workflowboard")}
      subtitle={t("Volg talent per vacature en zet de volgende stap.")}
      actions={<Button icon={<ReloadOutlined />} onClick={refresh}>{t("Vernieuwen")}</Button>}
    >
      <section className="rw-panel">
        <div className="rw-board-summary">
          <div><strong aria-label={loading ? t("Bezig met laden") : undefined}>{loading || error ? "—" : boardMetrics.vacancies}</strong><span>{t("Vacatures")}</span></div>
          <div><strong aria-label={loading ? t("Bezig met laden") : undefined}>{loading || error ? "—" : boardMetrics.talents}</strong><span>{t("Talent op het bord")}</span></div>
          <div><strong aria-label={loading ? t("Bezig met laden") : undefined}>{loading || error ? "—" : boardMetrics.selected}</strong><span>{t("Geselecteerd")}</span></div>
          <div><strong aria-label={loading ? t("Bezig met laden") : undefined}>{loading || error ? "—" : boardMetrics.onboarding}</strong><span>{t("Onboarding")}</span></div>
          <div><strong aria-label={loading ? t("Bezig met laden") : undefined}>{loading || error ? "—" : boardMetrics.dropped}</strong><span>{t("Afgewezen")}</span></div>
        </div>
        <div className="rw-filter-bar">
          <Input prefix={<SearchOutlined />} value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t("Zoek talent, vacature, klant of status")} aria-label={t("Zoeken")} className="rw-board-search" allowClear />
          <Select value={workflowId} onChange={setWorkflowId} options={[{ value: "all", label: t("Alle workflows") }, ...workflowOpts]} className="rw-filter-select" aria-label={t("Workflow")} />
          <Select value={vacancyId} onChange={setVacancyId} options={[{ value: "all", label: t("Alle vacatures") }, ...vacancyOptions]} aria-label={t("Vacature")} className="rw-filter-select" showSearch optionFilterProp="label" />
          <Select value={customerId} onChange={setCustomerId} options={[{ value: "all", label: t("Alle klanten") }, ...customerOpts]} aria-label={t("Klant")} className="rw-filter-select" showSearch optionFilterProp="label" />
          <Select value={recruiterId} onChange={setRecruiterId} options={[{ value: "all", label: t("Alle recruiters") }, ...recruiterOpts]} aria-label={t("Recruiter")} className="rw-filter-select" showSearch optionFilterProp="label" />
        </div>
        <div className="rw-board-vacancy-strip">
          {selectedVacancies.slice(0, 6).map((vacancy) => (
            <Link key={vacancy.recruitmentId} to={`/recruitment-workspace/vacatures/${vacancy.recruitmentId}`} className="rw-board-vacancy-pill">
              <strong>{vacancy.title}</strong>
              <span>{vacancy.customerName || vacancy.opportunityName || t("Geen klant")}{vacancy.positions ? ` · ${t("{n} posities", { n: vacancy.positions })}` : ""}</span>
            </Link>
          ))}
          {selectedVacancies.length > 6 && <span className="rw-board-more">{t("+{n} meer", { n: selectedVacancies.length - 6 })}</span>}
        </div>
        {loading ? <div className="rw-loading-state"><Spin /><span>{t("Workflowboard laden…")}</span></div> : error ? <div className="rw-error-state"><strong>{t("Workflowboard kon niet laden")}</strong><span>{String(error)}</span></div> : selectedVacancies.length === 0 ? <div className="rw-empty-state"><strong>{t("Geen vacatures voor deze filters")}</strong><span>{t("Verruim de filters of open de vacaturelijst om actieve vacatures te controleren.")}</span></div> : boardStages.length === 0 ? <div className="rw-empty-state"><strong>{t("Geen fasen gevonden")}</strong><span>{t("Koppel een workflow met fasen aan deze vacatures.")}</span></div> : (
          <div className="rw-kanban wide">
            {boardStages.map((stage) => {
              const cards = visibleSubmissions.filter((item) => recordMatchesStage(item, stage));
              return (
                <div className="rw-kanban-column" key={stage.boardKey || stage.stageId}>
                  <div className="rw-kanban-title"><strong>{stage.name}</strong><span>{cards.length}</span></div>
                  {cards.length === 0 ? <div className="rw-kanban-empty">{t("Geen talent")}</div> : cards.map((record) => {
                    const vacancy = vacancyLookup[String(record.recruitmentId)] || {};
                    const deadline = compactDate(vacancy.closeByDate || vacancy.endDate || vacancy.avilableDate || vacancy.availableDate || record.availability, dateLocale);
                    return (
                      <Card size="small" key={record.id} className="rw-candidate-card">
                        <div className="rw-candidate-card-head">
                          <strong>{record.talentName}</strong>
                          {statusTag(record)}
                        </div>
                        <div className="rw-card-meta">
                          <Link to={`/recruitment-workspace/vacatures/${record.recruitmentId}`}>{record.vacancyTitle}</Link>
                          <span>{record.customerName}</span>
                        </div>
                        <div className="rw-card-signal-row">
                          <Tooltip title={t("Recruiter")}>
                            <span><UserOutlined /> {vacancy.recruiterName || vacancy.ownerName || vacancy.recruitOwner || t("Recruitment")}</span>
                          </Tooltip>
                          {deadline && (
                            <Tooltip title={t("Deadline of beschikbaarheid")}>
                              <span><ClockCircleOutlined /> {deadline}</span>
                            </Tooltip>
                          )}
                        </div>
                        <Select size="small" value={record.stageId || stage.stageId} disabled={!stageOptionsForRecord(record).length} aria-label={t("Fase voor {name}", { name: record.talentName })} onChange={(nextStageId) => updateStage(record, nextStageId)} options={stageOptionsForRecord(record)} className="rw-full" />
                        <div className="rw-card-actions">
                          {!record.candidateId && <span className="rw-muted">{t("Geen talent gekoppeld")}</span>}{record.candidateId && <Link to={`/recruitment-workspace/talent/${record.candidateId}`}><Button size="small">{t("Dossier")}</Button></Link>}
                          <Button size="small" type="primary" icon={<PlayCircleOutlined />} onClick={() => setActionRecord(record)}>{t("Acties")}</Button>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              );
            })}
          </div>
        )}
      </section>

      <StageActionModal
        open={Boolean(actionRecord)}
        record={actionRecord}
        vacancy={selectedVacancies.find((item) => String(item.recruitmentId) === String(actionRecord?.recruitmentId))}
        context={context}
        onClose={() => setActionRecord(null)}
        onSaved={handleActionSaved}
      />
    </WorkspaceLayout>
  );
}
