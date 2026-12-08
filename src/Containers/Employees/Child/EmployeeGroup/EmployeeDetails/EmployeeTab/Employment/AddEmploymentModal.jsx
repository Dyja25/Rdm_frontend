import { lazy, Suspense, Component } from "react";
import { FormattedMessage } from "react-intl";
import { BundleLoader } from "../../../../../../../Components/Placeholder";
import { StyledModal } from "../../../../../../../Components/UI/Antd";

import { tNow } from "../../../../../../../Language/useT";
const EmploymentDocumentForm = lazy(() =>
    import("./EmploymentDocumentForm")
);

class AddEmploymentModal extends Component {
    render() {
        const { addEmploymentModal, handleEmploymentModal, ...formProps } = this.props;
        return (
            <>
                <StyledModal
                    // title={tNow("Werkervaring")}
                    title={<FormattedMessage
                        id="app.employment"
                        defaultMessage="Employment"
                    />}
                    width="55%"

                    visible={addEmploymentModal}
                    destroyOnClose

                    maskClosable={false}
                    maskStyle={{ backgroundColor: "rgba(1, 30, 71,0.7)" }}
                    style={{ top: 40 }}
                    onCancel={() => handleEmploymentModal(false)}
                    footer={null}
                >
                    <Suspense fallback={<BundleLoader />}>
                        <EmploymentDocumentForm />
                    </Suspense>
                </StyledModal>
            </>
        );
    }
}

export default AddEmploymentModal;
