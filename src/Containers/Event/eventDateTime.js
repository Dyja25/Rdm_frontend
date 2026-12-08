import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

export const combineEventDateAndTime = (dateValue, timeValue, zone) => {
  if (!dateValue || !timeValue) return null;
  const date = dayjs(dateValue);
  const time = dayjs(timeValue);
  if (!date.isValid() || !time.isValid()) return null;

  const wallTime = `${date.format("YYYY-MM-DD")}T${time.format("HH:mm")}:00`;
  const combined = dayjs(wallTime);
  if (!zone) return combined.toISOString();

  // Older accounts use labels such as "(GMT+05:30) ...".
  const offset = String(zone).match(/GMT([+-])(\d{2}):(\d{2})/);
  if (offset) {
    const minutes = (Number(offset[2]) * 60 + Number(offset[3])) * (offset[1] === "-" ? -1 : 1);
    return dayjs.utc(wallTime).subtract(minutes, "minute").toISOString();
  }

  try {
    const zoned = dayjs.tz(wallTime, zone);
    // Reject local times that do not exist during a daylight-saving change.
    if (zoned.format("YYYY-MM-DDTHH:mm") !== wallTime.slice(0, 16)) return null;
    return zoned.toISOString();
  } catch {
    return null;
  }
};


// Existing records store instants in UTC. Show their wall-clock time in the
// record's selected zone before the user edits them.
export const activityEditValues = (record) => {
  if (!record) return record;
  const display = value => {
    if (!value || !dayjs(value).isValid()) return null;
    const zone = record.timeZone;
    if (!zone) return dayjs(value);
    const offset = String(zone).match(/GMT([+-])(\d{2}):(\d{2})/);
    if (offset) {
      const minutes = (Number(offset[2]) * 60 + Number(offset[3])) * (offset[1] === "-" ? -1 : 1);
      return dayjs.utc(value).utcOffset(minutes);
    }
    try { return dayjs(value).tz(zone); } catch { return dayjs(value); }
  };
  const start = display(record.startDate);
  const end = display(record.endDate);
  return { ...record, startDate: start, startTime: start, endDate: end, endTime: end };
};
