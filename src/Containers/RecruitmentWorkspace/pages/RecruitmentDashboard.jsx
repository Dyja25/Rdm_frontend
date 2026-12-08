import { useMemo } from "react";
import dayjs from "dayjs";
import { submissionState } from "../services/recruitmentData";
import { Link } from "react-router-dom";
import { Button, Empty, Spin, Tag, Tooltip } from "antd";
import {
  AlertOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  PlusCircleOutlined,
  ReloadOutlined,
  UserSwitchOutlined,
} from "@ant-design/icons";
import WorkspaceLayout from "../components/WorkspaceLayout";
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { getEntityId, normalizeArray } from "../services/rdmRecruitmentApi";
import useT from "../../../Language/useT";

const lower = (value) => String(value || "").toLowerCase();
const vacancyId = (vacancy) => getEntityId(vacancy, ["recruitmentId", "requirementId", "id"]);
const profileId = (submission) => getEntityId(submission, ["profileId", "recruitmentProfileId", "id"]);

const isClosedVacancy = (vacancy) => {
  const status = lower(vacancy.status || vacancy.recruitmentStatus || vacancy.stageName);
  return Boolean(vacancy.closeInd || vacancy.closedInd || vacancy.deleteInd) || status.includes("closed") || status.includes("gesloten");
};

const getCloseDate = (vacancy) => {
  const raw = vacancy.closeByDate || vacancy.closeDate || vacancy.endDate;
  const date = raw ? dayjs(raw) : null;
  return date?.isValid() ? date : null;
};

const getSubmissionStageText = (submission) =>
  lower(
    submission.stageName ||
    submission.stage ||
    submission.status ||
    submission.recruitmentStatus ||
    submission.statusName ||
    submission.workflowStatus ||
    ""
  );

const submissionMatches = (submission, words) => {
  const text = getSubmissionStageText(submission);
  return words.some((word) => text.includes(word));
};

const flattenSubmissions = (requirements) =>
  normalizeArray(requirements).flatMap((vacancy) =>
    normalizeArray(vacancy.submissions || vacancy.profiles || vacancy.candidates || vacancy.recruitmentProfiles).map((submission) => ({
      ...submission,
      vacancy,
      vacancyId: vacancyId(vacancy),
      vacancyTitle: vacancy.title || vacancy.requirementName || vacancy.jobOrder || "Vacature",
      customerName: vacancy.customerName || vacancy.accountName || "-",
      workflowName: vacancy.workflowName || vacancy.recruitmentProcessName || vacancy.processName || "-",
    }))
  );

const countSubmissionsBy = (submissions, words) => submissions.filter((submission) => submissionMatches(submission, words)).length;

const actionPriority = (item) => ({ high: 0, medium: 1, low: 2 }[item.priority] ?? 3);

const greeting = () => {
  const hour = dayjs().hour();
  if (hour < 12) return "Goedemorgen, dit vraagt aandacht";
  if (hour < 18) return "Goedemiddag, dit vraagt aandacht";
  return "Goedenavond, dit vraagt aandacht";
};

function buildActionItems({ openVacancies, submissions }, t) {
  const today = dayjs().startOf("day");
  const actionItems = [];

  openVacancies.forEach((vacancy) => {
    const id = vacancyId(vacancy);
    const title = vacancy.title || vacancy.requirementName || vacancy.jobOrder || t("Vacature");
    const closeDate = getCloseDate(vacancy);
    const vacancySubmissions = normalizeArray(vacancy.submissions || vacancy.profiles || vacancy.candidates || vacancy.recruitmentProfiles);

    if (!vacancy.workflowId && !vacancy.recruitmentProcessId) {
      actionItems.push({
        key: `workflow-${id}`,
        priority: "high",
        type: t("Workflow ontbreekt"),
        title,
        description: t("Deze vacature heeft nog geen workflow gekoppeld."),
        link: `/recruitment-workspace/vacatures/${id}`,
      });
    }

    if (!vacancySubmissions.length) {
      actionItems.push({
        key: `no-talent-${id}`,
        priority: "medium",
        type: t("Geen talent"),
        title,
        description: t("Er is nog geen talent voorgesteld op deze vacature."),
        link: `/recruitment-workspace/vacatures/${id}`,
      });
    }

    if (closeDate) {
      const diff = closeDate.diff(today, "day");
      if (diff < 0) {
        actionItems.push({
          key: `overdue-${id}`,
          priority: "high",
          type: t("Sluitingsdatum verlopen"),
          title,
          description: t("Sluitingsdatum was {date}. Controleer of de vacature gesloten of verlengd moet worden.", { date: closeDate.format("DD-MM-YYYY") }),
          link: `/recruitment-workspace/vacatures/${id}`,
        });
      } else if (diff <= 14) {
        actionItems.push({
          key: `closing-${id}`,
          priority: "medium",
          type: t("Sluit binnenkort"),
          title,
          description: diff === 0 ? t("Sluit vandaag: {date}.", { date: closeDate.format("DD-MM-YYYY") }) : t(diff === 1 ? "Sluit over 1 dag: {date}." : "Sluit over {n} dagen: {date}.", { n: diff, date: closeDate.format("DD-MM-YYYY") }),
          link: `/recruitment-workspace/vacatures/${id}`,
        });
      }
    }
  });

  submissions.forEach((submission) => {
    const id = profileId(submission);
    if (!id) return;
    if (submissionMatches(submission, ["submitted", "screening", "review", "new"])) {
      actionItems.push({
        key: `candidate-${id}`,
        priority: "low",
        type: t("Talent opvolgen"),
        title: submission.fullName || submission.candidateName || submission.name || submission.profileName || "Talent",
        description: `${submission.vacancyTitle} · ${submission.stageName || submission.status || t("Nieuwe workflowstatus")}`,
        link: `/recruitment-workspace/vacatures/${submission.vacancyId}`,
      });
    }
  });

  return actionItems.sort((a, b) => actionPriority(a) - actionPriority(b)).slice(0, 12);
}

function PriorityTag({ priority }) {
  const t = useT();
  if (priority === "high") return <Tag color="red">{t("Hoog")}</Tag>;
  if (priority === "medium") return <Tag color="orange">{t("Middel")}</Tag>;
  return <Tag color="blue">{t("Laag")}</Tag>;
}

export default function RecruitmentDashboard() {
  const t = useT();
  const { data, loading, error, refresh } = useRecruitmentWorkspaceData({ includeSubmissions: true });

  const dashboard = useMemo(() => {
    const requirements = normalizeArray(data.requirements);
    const openVacancies = requirements.filter((item) => !isClosedVacancy(item));
    const submissions = flattenSubmissions(requirements);
    const today = dayjs().startOf("day");
    const closingSoon = openVacancies.filter((vacancy) => {
      const closeDate = getCloseDate(vacancy);
      if (!closeDate) return false;
      const diff = closeDate.diff(today, "day");
      return diff >= 0 && diff <= 14;
    });
    const overdue = openVacancies.filter((vacancy) => {
      const closeDate = getCloseDate(vacancy);
      return closeDate ? closeDate.diff(today, "day") < 0 : false;
    });
    const withoutTalent = openVacancies.filter((vacancy) => !normalizeArray(vacancy.submissions || vacancy.profiles || vacancy.candidates || vacancy.recruitmentProfiles).length);
    const missingWorkflow = openVacancies.filter((vacancy) => !vacancy.workflowId && !vacancy.recruitmentProcessId);
    const openPositions = openVacancies.reduce((sum, item) => sum + Number(item.positions || item.number || 0), 0);

    return {
      requirements,
      openVacancies,
      submissions,
      closingSoon,
      overdue,
      withoutTalent,
      missingWorkflow,
      actionItems: buildActionItems({ openVacancies, submissions }, t),
      metrics: [
        { label: t("Open vacatures"), value: openVacancies.length, hint: t("Vacatures"), tone: "neutral" },
        { label: t("Open posities"), value: openPositions, hint: t("Som van posities"), tone: "neutral" },
        { label: t("Talent in workflow"), value: submissions.length, hint: t("Profielen"), tone: "neutral" },
        { label: t("Voorgesteld"), value: countSubmissionsBy(submissions, ["submitted", "screening", "review", "new"]), hint: t("Opvolgen"), tone: "attention" },
        { label: t("Interview"), value: countSubmissionsBy(submissions, ["interview"]), hint: t("Gesprekken"), tone: "neutral" },
        { label: t("Geselecteerd"), value: submissions.filter((row) => submissionState(row) === "selected").length, hint: t("Klaar voor aanbod"), tone: "success" },
        { label: t("Onboarding"), value: submissions.filter((row) => submissionState(row) === "onboarding").length, hint: t("In onboarding"), tone: "success" },
        { label: t("Actie nodig"), value: overdue.length + closingSoon.length + withoutTalent.length + missingWorkflow.length, hint: t("Vacaturechecks"), tone: "danger" },
      ],
    };
  }, [data, t]);

  const recentVacancies = [...dashboard.openVacancies]
    .sort((a, b) => {
      const aDate = dayjs(a.modifiedAt || a.updatedAt || a.createdAt || a.closeByDate || 0).valueOf();
      const bDate = dayjs(b.modifiedAt || b.updatedAt || b.createdAt || b.closeByDate || 0).valueOf();
      return bDate - aDate;
    })
    .slice(0, 8);

  return (
    <WorkspaceLayout
      title={t(greeting())}
      subtitle={t("Je acties, open vacatures en voortgang op één plek.")}
      actions={(
        <>
          <Button icon={<ReloadOutlined />} onClick={refresh}>{t("Vernieuwen")}</Button>
          <Link to="/recruitment-workspace/workflow-board"><Button icon={<UserSwitchOutlined />}>{t("Workflowboard")}</Button></Link>
          <Link to="/recruitment-workspace/vacatures/new"><Button type="primary" icon={<PlusCircleOutlined />}>{t("Nieuwe vacature")}</Button></Link>
        </>
      )}
    >
      {loading ? <Spin /> : error ? <div className="rw-error-state">{String(error)}</div> : (
        <>
          <section className="rw-metrics-grid rw-metrics-grid-wide">
            {dashboard.metrics.map((metric) => (
              <div className={`rw-metric-card tone-${metric.tone}`} key={metric.label}>
                <span>{metric.label}</span>
                <strong aria-label={loading ? t("Bezig met laden") : undefined}>{loading || error ? "—" : metric.value}</strong>
                <small>{metric.hint}</small>
              </div>
            ))}
          </section>

          <section className="rw-dashboard-grid rw-dashboard-grid-balanced">
            <div className="rw-panel">
              <div className="rw-panel-header compact">
                <div>
                  <h2>{t("Actiecentrum")}</h2>
                  <p>{t("Vacatures en talent die vandaag aandacht nodig hebben.")}</p>
                </div>
                <Tooltip title={t("Gebaseerd op sluitingsdatums, ontbrekende workflows, vacatures zonder talent en talent in de fase voorgesteld of screening.")}>
                  <ExclamationCircleOutlined className="rw-muted-icon" />
                </Tooltip>
              </div>

              {dashboard.actionItems.length ? (
                <div className="rw-action-list">
                  {dashboard.actionItems.map((item) => (
                    <Link className={`rw-action-item priority-${item.priority}`} key={item.key} to={item.link}>
                      <span className="rw-action-icon">
                        {item.priority === "high" ? <AlertOutlined /> : item.priority === "medium" ? <ClockCircleOutlined /> : <CheckCircleOutlined />}
                      </span>
                      <span className="rw-action-body">
                        <span className="rw-action-title"><strong>{item.title}</strong><PriorityTag priority={item.priority} /></span>
                        <small>{item.type}</small>
                        <em>{item.description}</em>
                      </span>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="rw-empty-state"><strong>{t("Geen urgente acties gevonden.")}</strong><span>{t("De geladen vacatures hebben workflows, sluitingsdatums zijn onder controle en er zijn geen duidelijke blokkades.")}</span></div>
              )}
            </div>

            <div className="rw-panel">
              <div className="rw-panel-header compact">
                <div><h2>{t("Pipeline")}</h2><p>{t("De actuele voortgang van je voorgestelde talent.")}</p></div>
                <Link to="/recruitment-workspace/workflow-board"><Button>{t("Naar workflowboard")}</Button></Link>
              </div>
              <div className="rw-stage-summary">
                <span><strong>{countSubmissionsBy(dashboard.submissions, ["submitted", "screening", "review", "new"])}</strong><small>{t("Voorgesteld / screening")}</small></span>
                <span><strong>{countSubmissionsBy(dashboard.submissions, ["interview"])}</strong><small>{t("Interview")}</small></span>
                <span><strong>{countSubmissionsBy(dashboard.submissions, ["selected", "select", "approved", "approve"])}</strong><small>{t("Geselecteerd")}</small></span>
                <span><strong>{countSubmissionsBy(dashboard.submissions, ["onboarding", "onboard"])}</strong><small>{t("Onboarding")}</small></span>
              </div>
              {!dashboard.submissions.length && <Empty description={t("Nog geen talent in workflow gevonden")} />}
            </div>
          </section>

          <section className="rw-dashboard-grid">
            <div className="rw-panel">
              <div className="rw-panel-header compact">
                <div><h2>{t("Recente open vacatures")}</h2><p>{t("Volg je recente vacatures en open posities.")}</p></div>
                <Link to="/recruitment-workspace/vacatures"><Button>{t("Alle vacatures")}</Button></Link>
              </div>
              {recentVacancies.length ? (
                <div className="rw-table rw-dashboard-table">
                  <div className="rw-table-row rw-table-head"><span>{t("Vacature")}</span><span>{t("Klant")}</span><span>{t("Workflow")}</span><span>{t("Sluitdatum")}</span><span>{t("Posities")}</span><span></span></div>
                  {recentVacancies.map((vacancy) => {
                    const id = vacancyId(vacancy);
                    const closeDate = getCloseDate(vacancy);
                    return (
                      <div className="rw-table-row" key={id}>
                        <span><strong>{vacancy.title}</strong><small>{vacancy.jobOrder || id}</small></span>
                        <span>{vacancy.customerName || vacancy.opportunityName || "-"}</span>
                        <span>{vacancy.workflowName || vacancy.recruitmentProcessName || vacancy.workflowId || "-"}</span>
                        <span>{closeDate ? closeDate.format("DD-MM-YYYY") : "-"}</span>
                        <span>{vacancy.positions || vacancy.number || 0}</span>
                        <span><Link to={`/recruitment-workspace/vacatures/${id}`}>{t("Openen")}</Link></span>
                      </div>
                    );
                  })}
                </div>
              ) : <Empty description={t("Nog geen open vacatures gevonden")} />}
            </div>

            <div className="rw-panel">
              <div className="rw-panel-header compact"><h2>{t("Kwaliteitschecks")}</h2></div>
              <div className="rw-check-list">
                <Link to="/recruitment-workspace/vacatures" className="rw-check-row"><strong>{dashboard.missingWorkflow.length}</strong><span>{t("Open vacatures zonder workflow")}</span></Link>
                <Link to="/recruitment-workspace/vacatures" className="rw-check-row"><strong>{dashboard.withoutTalent.length}</strong><span>{t("Open vacatures zonder voorgesteld talent")}</span></Link>
                <Link to="/recruitment-workspace/vacatures" className="rw-check-row"><strong>{dashboard.closingSoon.length}</strong><span>{t("Vacatures die binnen 14 dagen sluiten")}</span></Link>
                <Link to="/recruitment-workspace/vacatures" className="rw-check-row danger"><strong>{dashboard.overdue.length}</strong><span>{t("Vacatures met verlopen sluitdatum")}</span></Link>
              </div>
            </div>
          </section>
        </>
      )}
    </WorkspaceLayout>
  );
}
