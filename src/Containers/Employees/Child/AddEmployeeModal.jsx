import { lazy, Suspense, Component } from "react";
import { BundleLoader } from "../../../Components/Placeholder";
import { StyledModal } from "../../../Components/UI/Antd";
import { tNow } from "../../../Language/useT";
const EmployeeForm = lazy(() => import("./EmployeeForm"));

class AddEmployeeModal extends Component {
  render() {
    const { addEmployeeModal, handleEmployeeModal, ...formProps } = this.props;
    return (
      <>
        <StyledModal
          className="rdm-crud-modal rdm-employee-create-modal"
          //title={tNow("Nieuwe medewerker")}
          title={tNow("Medewerker toevoegen")}

          width={960}
          open={addEmployeeModal}
          destroyOnClose
          maskClosable={false}
          maskStyle={{ backgroundColor: "rgba(1, 30, 71,0.7)" }}
          style={{ top: 40 }}
          onCancel={() => handleEmployeeModal(false)}
          footer={null}
        >
          <Suspense fallback={<BundleLoader />}><EmployeeForm /></Suspense>
        </StyledModal>
      </>
    );
  }
}

export default AddEmployeeModal;
