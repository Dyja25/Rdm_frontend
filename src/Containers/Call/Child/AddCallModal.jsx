import { Suspense } from "react";
import { StyledModal } from "../../../Components/UI/Antd";
import { BundleLoader } from "../../../Components/Placeholder";
import CallForm from "./CallForm";
import { FormattedMessage } from "react-intl";
import { tNow } from "../../../Language/useT";
const AddCallModal = (props) => {
  const { addCallModal, handleCallModal, ...formProps } = props;
  return (
    <>
      <StyledModal
        className="rdm-workflow-modal"
        // title={tNow("Gesprek plannen")}
        title={<FormattedMessage
          id="app.schedulecall"
          defaultMessage="Schedule Call"
        />}
        width={760}
        visible={addCallModal}
        maskClosable={false}
        destroyOnClose
        maskStyle={{ backgroundColor: "rgba(1, 30, 71,0.7)" }}
        onCancel={() => handleCallModal(false)}
        style={{ top: 40 }}
        footer={null}
      >
        <Suspense fallback={<BundleLoader />}>
          <CallForm {...formProps} selectedCall={props.selectedCall} />
        </Suspense>
      </StyledModal>
    </>
  );
};

export default AddCallModal;
