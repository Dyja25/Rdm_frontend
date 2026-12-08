import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import dayjs from "dayjs";
import { Button, Empty, Input, Spin } from "antd";
import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import WorkspaceLayout from "../components/WorkspaceLayout";
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { getEntityId } from "../services/rdmRecruitmentApi";
import useT from "../../../Language/useT";

const PAGE_SIZE = 24;
const TONES = ["green", "blue", "orange", "red"];

const initials = (name = "") => name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "?";
const availableNow = (talent) => {
  if (!talent.availableDate) return false;
  const date = dayjs(talent.availableDate);
  return date.isValid() && !date.isAfter(dayjs(), "day");
};

export default function TalentListPage() {
  const t = useT();
  const { data, loading, error } = useRecruitmentWorkspaceData();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [limit, setLimit] = useState(PAGE_SIZE);

  const filters = [
    { id: "all", label: t("Alles"), test: () => true },
    { id: "now", label: t("Direct beschikbaar"), test: availableNow },
    { id: "email", label: t("Met e-mail"), test: (talent) => Boolean(talent.email) },
    { id: "phone", label: t("Met telefoon"), test: (talent) => Boolean(talent.phone) },
  ];

  const talents = useMemo(() => {
    const needle = query.trim().toLowerCase().replace(/\s+/g, " ");
    const active = filters.find((item) => item.id === filter) || filters[0];
    return data.candidates.filter((talent) => {
      const skills = (talent.skills || []).map(String).join(" ");
      const haystack = `${talent.fullName} ${talent.email || ""} ${talent.phone || ""} ${talent.role || ""} ${skills}`.toLowerCase().replace(/\s+/g, " ");
      return (!needle || haystack.includes(needle)) && active.test(talent);
    });
    // filters only depends on t for labels; the tests are stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.candidates, query, filter]);

  const talentSummary = useMemo(() => [
    { label: t("Talent"), value: data.candidates.length, hint: t("Je talentenbestand") },
    { label: t("Direct beschikbaar"), value: data.candidates.filter(availableNow).length, hint: t("Beschikbaarheid bereikt") },
    { label: t("Met e-mail"), value: data.candidates.filter((talent) => talent.email).length, hint: t("Direct benaderbaar") },
    { label: t("Met telefoon"), value: data.candidates.filter((talent) => talent.phone).length, hint: t("Snel opvolgen") },
  ], [data.candidates, t]);

  const visible = talents.slice(0, limit);

  return (
    <WorkspaceLayout
      title={t("Talent")}
      subtitle={t("Zoek kandidaten en open hun dossier.")}
      actions={<Link to="/recruitment-workspace/talent/new"><Button type="primary" icon={<PlusOutlined />}>{t("Talent toevoegen")}</Button></Link>}
    >
      <section className="rw-workbench-strip">
        {talentSummary.map((item) => (
          <div key={item.label}>
            <span>{item.label}</span>
            <strong aria-label={loading ? t("Bezig met laden") : undefined}>{loading || error ? "—" : item.value}</strong>
            <small>{item.hint}</small>
          </div>
        ))}
      </section>

      <div className="stw-toolbar">
        <Input className="stw-search" size="large" prefix={<SearchOutlined />} allowClear aria-label={t("Zoeken")} placeholder={t("Zoek op naam, e-mail, telefoon, rol of skill")} value={query} onChange={(event) => { setQuery(event.target.value); setLimit(PAGE_SIZE); }} />
        <div className="stw-chips" role="group" aria-label={t("Snelfilters")}>
          {filters.map((item) => (
            <button key={item.id} type="button" className={filter === item.id ? "stw-chip active" : "stw-chip"} aria-pressed={filter === item.id} onClick={() => { setFilter(item.id); setLimit(PAGE_SIZE); }}>{item.label}</button>
          ))}
        </div>
      </div>

      {loading ? <Spin /> : error ? <div className="rw-error-state">{String(error)}</div> : talents.length ? (
        <>
          <p className="stw-result-count">{t(talents.length === 1 ? "1 talent gevonden" : "{n} talenten gevonden", { n: talents.length })}</p>
          <section className="stw-card-grid" aria-label={t("Resultaten")}>
            {visible.map((talent, index) => {
              const id = getEntityId(talent, ["candidateId", "id"]);
              const tone = TONES[index % TONES.length];
              const now = availableNow(talent);
              return (
                <Link key={id} to={`/recruitment-workspace/talent/${encodeURIComponent(id)}`} className="stw-talent-card">
                  <span className="stw-talent-head">
                    <span className={`stw-avatar tone-${tone}`} aria-hidden="true">{initials(talent.fullName)}</span>
                    <span className="stw-talent-name">
                      <strong>{talent.fullName || t("Talent")}</strong>
                      <small>{talent.role || t("Geen rol ingevuld")}</small>
                    </span>
                    {talent.availableDate && (
                      <span className={now ? "stw-badge green" : "stw-badge"}>{now ? t("Direct") : dayjs(talent.availableDate).format("DD-MM-YYYY")}</span>
                    )}
                  </span>
                  <span className="stw-skill-row">
                    {(talent.skills || []).slice(0, 4).map((skill) => <span key={String(skill)} className="stw-skill">{String(skill)}</span>)}
                    {!(talent.skills || []).length && <span className="stw-muted">{t("Nog geen skills")}</span>}
                  </span>
                  <span className="stw-talent-foot">
                    <span>{talent.email || t("Geen e-mail")}</span>
                    <span>{talent.phone || ""}</span>
                  </span>
                </Link>
              );
            })}
          </section>
          {talents.length > limit && (
            <div className="stw-load-more"><Button onClick={() => setLimit((value) => value + PAGE_SIZE)}>{t("Meer tonen ({n} resterend)", { n: talents.length - limit })}</Button></div>
          )}
        </>
      ) : <Empty description={t("Geen talent gevonden")} />}
    </WorkspaceLayout>
  );
}
