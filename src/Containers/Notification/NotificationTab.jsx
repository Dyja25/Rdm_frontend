import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Button, Empty, Spin, Tabs } from "antd";
import { BellOutlined, CheckOutlined, ReloadOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { getPastNotifications, getPresentNotifications, updateNotifcation } from "./NotificationAction";
import useT from "../../Language/useT";

export default function NotificationTab() {
  const t = useT();
  const dispatch = useDispatch();
  const userId = useSelector(state => state.auth.userDetails?.userId);
  const state = useSelector(state => state.notification);
  const [active, setActive] = useState("today");
  const load = () => userId && dispatch(active === "today" ? getPresentNotifications(userId) : getPastNotifications(userId));
  useEffect(() => {
    if (!userId) return;
    const refresh = () => { if (!document.hidden) dispatch(active === "today" ? getPresentNotifications(userId) : getPastNotifications(userId)); };
    refresh(); const timer = setInterval(refresh, 30000);
    return () => clearInterval(timer);
  }, [active, dispatch, userId]);
  const rows = active === "today" ? state.presentNotifications : state.pastNotifications;
  const loading = active === "today" ? state.fetchingPresentNotifications : state.fetchingPastNotifications;
  const error = active === "today" ? state.fetchingPresentNotificationsError : state.fetchingPastNotificationsError;
  return <section className="rdm-notification-content">
    <Tabs activeKey={active} onChange={setActive} items={[{ key: "today", label: t("Vandaag") }, { key: "past", label: t("Vorige") }]} />
    {error && <Alert type="error" showIcon message={t("Meldingen konden niet worden geladen.")} />}
    {state.updatingNotificationError && <Alert type="error" showIcon message={t("De melding kon niet worden bijgewerkt.")} />}
    {loading ? <Spin /> : rows?.length ? <ul className="rdm-notification-list">{rows.map((item, index) => <li key={item.notificationId || index} className={item.notificationReadInd ? "is-read" : "is-unread"}>
      <span className="rdm-notification-icon"><BellOutlined /></span>
      <div><p>{item.notificationMessage}</p><time>{dayjs(item.notificationDate).isValid() ? dayjs(item.notificationDate).format("DD-MM-YYYY HH:mm") : ""}</time>
      {!item.notificationReadInd && item.notificationId && <Button type="link" size="small" icon={<CheckOutlined />} loading={state.updatingNotification} onClick={() => dispatch(updateNotifcation(item.notificationId, item))}>{t("Markeer als gelezen")}</Button>}</div>
    </li>)}</ul> : <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={t("Geen meldingen")} />}
    <Button type="text" icon={<ReloadOutlined />} onClick={load} loading={loading}>{t("Vernieuwen")}</Button>
  </section>;
}
