import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Button, Tooltip, message } from "antd";
import dayjs from "dayjs";
import { rdmRecruitmentApi, formatApiError } from "../../RecruitmentWorkspace/services/rdmRecruitmentApi";

export default function StartStop() {
  const userId = useSelector(state => state.auth.userDetails?.userId);
  const [running, setRunning] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const rows = await rdmRecruitmentApi.fetchAttendance(userId);
      const today = rows.find(row => dayjs(row.startDate).isSame(dayjs(), "day"));
      setRunning(Boolean(today?.startTime && !today.stopTime));
      setError("");
    } catch (err) { setError(formatApiError(err)); }
    finally { setLoading(false); }
  }, [userId]);
  useEffect(() => { load(); }, [load]);
  const toggle = async () => {
    if (loading || error || !userId) return;
    setLoading(true);
    try {
      const result = await rdmRecruitmentApi.saveAttendance(userId, !running);
      if (!result?.startTime) throw new Error("De server heeft de tijdregistratie niet bevestigd.");
      setRunning(Boolean(result.startTime && !result.stopTime));
      window.dispatchEvent(new Event("rdm-attendance-changed"));
      message.success(result.stopTime ? "Eindtijd opgeslagen." : "Begintijd opgeslagen.");
    } catch (err) { message.error(formatApiError(err)); }
    finally { setLoading(false); }
  };
  return <Tooltip title={error || "Registreer je gewerkte tijd"}><span><Button className="rdm-attendance-button" type={running ? "default" : "primary"} htmlType="button" loading={loading} disabled={Boolean(error) || !userId} onClick={toggle}>{error ? "Tijdregistratie niet beschikbaar" : running ? "Stop" : "Begin"}</Button></span></Tooltip>;
}
