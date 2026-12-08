import { Suspense, Component } from "react";
import { BundleLoader } from "../../../../../../../Components/Placeholder";
import { FormattedMessage } from "react-intl";
import { StyledModal } from "../../../../../../../Components/UI/Antd";
import PersonalDocumentForm from "./PersonalDocumentForm";

import { tNow } from "../../../../../../../Language/useT";
class AddPersonalModal extends Component {
  render() {
    const { addPersonalModal, handlePersonalModal, ...formProps } = this.props;
    return (
      <>
        <StyledModal
          //title={tNow("Contact bij nood")}
          title={<FormattedMessage
            id="app.emergencycontact"
            defaultMessage="Emergency Contact"
          />}
          width="55%"
          visible={addPersonalModal}
          destroyOnClose
          maskClosable={false}
          maskStyle={{ backgroundColor: "rgba(1, 30, 71,0.7)" }}
          style={{ top: 40 }}
          onCancel={() => handlePersonalModal(false)}
          footer={null}
        >
          <Suspense fallback={<BundleLoader />}>
            <PersonalDocumentForm />
          </Suspense>
        </StyledModal>
      </>
    );
  }
}

export default AddPersonalModal;
