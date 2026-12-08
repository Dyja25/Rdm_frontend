import { useCallback, useEffect, useMemo, useState } from "react";
import dayjs from "dayjs";
import { Button, Empty, Spin, Table } from "antd";
import { ReloadOutlined } from "@ant-design/icons";
import WorkspaceLayout from "../components/WorkspaceLayout";
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { formatApiError, rdmRecruitmentApi } from "../services/rdmRecruitmentApi";
import useT from "../../../Language/useT";

// Times arrive as "HH:mm[:ss]" (LocalTime). Duration is only shown when both exist.
const toMinutes = (value) => {
  if (!value) return null;
  const [h, m] = String(value).split(":").map(Number);
  return Number.isFinite(h) && Number.isFinite(m) ? h * 60 + m : null;
};
const shortTime = (value) => (value ? String(value).slice(0, 5) : "—");

export default function AttendancePage() {
  const t = useT();
  const { context } = useRecruitmentWorkspaceData();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    if (!context.userId) return;
    setLoading(true); setError(null);
    try {
      setRows(await rdmRecruitmentApi.fetchAttendance(context.userId));
    } catch (err) {
      setError(formatApiError(err, t("Aanwezigheid kon niet worden geladen.")));
    } finally {
      setLoading(false);
    }
  }, [context.userId, t]);

  useEffect(() => { load(); window.addEventListener("rdm-attendance-changed", load); return () => window.removeEventListener("rdm-attendance-changed", load); }, [load]);

  const enriched = useMemo(() => rows.map((row) => {
    const start = toMinutes(row.startTime);
    const stop = toMinutes(row.stopTime);
    const minutes = start !== null && stop !== null && stop >= start ? stop - start : null;
    return { ...row, minutes };
  }).sort((a, b) => String(b.startDate || "").localeCompare(String(a.startDate || ""))), [rows]);

  const weekMinutes = enriched
    .filter((row) => row.minutes !== null && row.startDate && dayjs(row.startDate).isAfter(dayjs().subtract(7, "day")))
    .reduce((sum, row) => sum + row.minutes, 0);
  const hours = (minutes) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
  const running = enriched.some((row) => row.startInd && !row.stopTime);

  const columns = [
    { title: t("Datum"), dataIndex: "startDate", render: (value) => (value ? dayjs(value).format("dd DD-MM-YYYY") : "—") },
    { title: t("Begin"), dataIndex: "startTime", render: shortTime },
    { title: t("Einde"), dataIndex: "stopTime", render: (value, row) => (value ? shortTime(value) : row.startInd ? t("Loopt nog") : "—") },
    { title: t("Duur"), dataIndex: "minutes", render: (value) => (value === null ? "—" : hours(value)) },
  ];

  return (
    <WorkspaceLayout
      title={t("Aanwezigheid")}
      subtitle={t("Je gewerkte tijd, geregistreerd met de knop Begin/Stop in de bovenbalk.")}
      actions={<Button icon={<ReloadOutlined />} onClick={load}>{t("Vernieuwen")}</Button>}
    >
      <section className="rw-workbench-strip">
        <div><span>{t("Afgelopen 7 dagen")}</span><strong>{loading || error ? "—" : hours(weekMinutes)}</strong><small>{t("uur gewerkt")}</small></div>
        <div><span>{t("Registraties")}</span><strong>{loading || error ? "—" : enriched.length}</strong><small>{t("totaal")}</small></div>
        <div><span>{t("Status")}</span><strong>{loading || error ? "—" : t(running ? "Gestart" : "Gestopt")}</strong><small>{t("huidige registratie")}</small></div>
      </section>
      <section className="rw-panel">
        {loading ? <Spin /> : error ? <div className="rw-error-state">{error}</div> : enriched.length ? (
          <Table rowKey={(row) => row.id || `${row.startDate}-${row.startTime}`} columns={columns} dataSource={enriched} pagination={{ pageSize: 15 }} />
        ) : <Empty description={t("Nog geen aanwezigheid geregistreerd")} />}
      </section>
    </WorkspaceLayout>
  );
}
