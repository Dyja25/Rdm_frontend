import "react";
import styled from "styled-components";
import { Calendar, dayjsLocalizer } from "react-big-calendar";
import dayjs from "dayjs";
import "react-big-calendar/lib/css/react-big-calendar.css";
import useT from "../../Language/useT";
// const localizer = dayjsLocalizer(dayjs);
const localizer = dayjsLocalizer(dayjs);
// import { StyledCalendar } from '../UI/Elements';

const StyledCalendar = styled(Calendar)`
  .rbc-time-content > * + * > * {
    border-left: 0.0625em solid ${props => props.theme.applicationBackground};
  }
  .rbc-timeslot-group {
    border-bottom: 0.0625em solid ${props => props.theme.applicationBackground};
  }
  .rbc-day-slot .rbc-time-slot {
    border-top: 0.0625em solid ${props => props.theme.applicationBackground};
  }
  .rbc-slot-selection {
    background-color: #E6EBF7;
  }
  .rbc-day-slot .rbc-time-column .rbc-now .rbc-today {
    background-color: red;
  }
`;
const CalendarInstance = props => {
  const t = useT();
  const messages = {
    today: t("Vandaag"), previous: t("Vorige"), next: t("Volgende"), month: t("Maand"), week: t("Week"),
    day: t("Dag"), agenda: t("Agenda"), date: t("Datum"), time: t("Tijd"), event: t("Item"),
    allDay: t("Hele dag"), noEventsInRange: t("Geen items in deze periode."), showMore: (count) => t("+{n} meer", { n: count }),
  };
  return (
    <div style={{ height: props.height || "500px" }}>
      <StyledCalendar
        localizer={localizer}
        messages={messages}
        culture={t("nl-NL") === "en-GB" ? "en" : "nl"}
        defaultView={props.defaultView || "week"}
        scrollToTime={props.scrollToTime || new Date()}
        formats={props.formats}
        min={props.min}
        max={props.max}
        events={props.events ? props.events : []}
        defaultDate={props.defaultDate || new Date()}
        startAccessor={event => new Date(event.start)}
        endAccessor={event => new Date(event.end)}
        selectable={props.selectable || false}
        popup={props.popup || true}
        onSelectEvent={props.onSelectEvent || null}
        onSelectSlot={range => {
          if (typeof props.onSelectSlot !== "undefined") {
            props.handleChooserModal(true);
            props.onSelectSlot(range);
          } else {
            props.handleChooserModal(true);
          }
        }}
        // onSelectEvent={props.onSelectEvent()}
        slotPropGetter={date => {
          // console.log(date)
        }}
        eventPropGetter={props.eventPropGetter}
      />
    </div>
  );
};
export default CalendarInstance;