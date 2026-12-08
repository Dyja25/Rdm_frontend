import { lazy, Suspense } from "react";
import { FormattedMessage } from "react-intl";
import { BundleLoader } from "../../../Components/Placeholder";
import { StyledModal } from "../../../Components/UI/Antd";
const ResumeForm = lazy(() => import("./ResumeForm.jsx"));

const AddCandidateResumeModal = (props) => {
  const {addCandidateResumeModal,handleCandidateResumeModal, ...formProps } = props;

  return (
    <>
      <StyledModal
        className="rdm-crud-modal rdm-candidate-resume-modal"
        // title="Opportunity"
        title={<FormattedMessage
          id="app.resume"
          defaultMessage="Resume"
        />}
        width="45%"
        visible={addCandidateResumeModal}
        maskClosable={false}
        destroyOnClose
        // maskStyle={{transition: '0.5s filter linear', filter: 'blur(1.25em)', width: '100%', height: '100%', padding: '3.125em', backgroundColor: 'rgba(49, 56, 66,0.7)'}}
        maskStyle={{ backgroundColor: "rgba(1, 30, 71,0.7)" }}
        style={{ top: 40 }}
        onCancel={() => handleCandidateResumeModal(false)}
        footer={null}
      >
        <Suspense fallback={<BundleLoader />}>
          <ResumeForm 
          addCandidateResumeModal={props.addCandidateResumeModal}
            handleResponseData={props.handleResponseData}
          responseData={props.responseData}
          {...formProps} />{" "}
        </Suspense>
      </StyledModal>
    </>
  );
};

export default AddCandidateResumeModal;
