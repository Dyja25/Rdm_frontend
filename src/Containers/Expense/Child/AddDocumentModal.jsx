import { lazy, Suspense, Component } from "react";
import "react-intl";
import { StyledModal } from "../../../Components/UI/Antd";
import { BundleLoader } from "../../../Components/Placeholder";
import { Button } from "antd";
import LinkedDocuments from "../../Candidate/Child/CandidateTable/CandidateDetails/CandidateDetailTab/Document/LinkedDocuments";

import { tNow } from "../../../Language/useT";
const AddDocumentForm =lazy(()=> import("./AddDocumentForm"));

const ButtonGroup = Button.Group;

class AddDocumentModal extends Component {
  render() {
    const { documentUploadModal, handleDocumentUploadModal } = this.props;
    return (
      <>
        <StyledModal
          title={tNow("Document")}
          //   title={
          //     <FormattedMessage id="app.document" defaultMessage="Document" />
          //   }
          width="65vw"
          visible={documentUploadModal}
          destroyOnClose
          maskClosable={false}
          style={{ top: 40 }}
          maskStyle={{ backgroundColor: "rgba(1, 30, 71,0.7)" }}
          onCancel={() => handleDocumentUploadModal(false)}
          footer={null}
        >
          <Suspense fallback={<BundleLoader />}>
            <AddDocumentForm />
            <LinkedDocuments />
          </Suspense>
        </StyledModal>
      </>
    );
  }
}

export default AddDocumentModal;