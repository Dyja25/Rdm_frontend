import { lazy, Suspense } from "react";
import { FormattedMessage } from "react-intl";
import { StyledModal } from "../../../Components/UI/Antd";
import { BundleLoader } from "../../../Components/Placeholder";
import { CalendarOutlined } from "@ant-design/icons";
import "./event-form.css";
import { tNow } from "../../../Language/useT";
const EventForm = lazy(() => import("./EventForm.jsx"));
const AddEventModal = (props) => {
  const { addEventModal, handleEventModal, ...formProps } = props;
  return (
    <>
      <StyledModal
        className="rdm-workflow-modal"
        // title={tNow("Afspraak plannen")}
        title={
          <div className="rdm-event-modal-title">
            <span className="rdm-event-modal-icon"><CalendarOutlined /></span>
            <span>
              <strong><FormattedMessage id="app.scheduleevent" defaultMessage="Afspraak plannen" /></strong>
              <small>{tNow("Plan het moment, koppel talent en leg de locatie vast.")}</small>
            </span>
          </div>
        }
        width={980}
        visible={addEventModal}
        maskClosable={false}
        destroyOnClose
        maskStyle={{ backgroundColor: "rgba(6, 24, 44, 0.66)", backdropFilter: "blur(4px)" }}
        style={{ top: 24 }}
        onCancel={() => handleEventModal(false)}
        footer={null}
      >
        <Suspense fallback={<BundleLoader />}>
          <EventForm {...formProps} />
        </Suspense>
      </StyledModal>
    </>
  );
};

export default AddEventModal;
