import { lazy, Suspense } from "react";
import { FormattedMessage } from "react-intl";
import { StyledModal } from "../../../Components/UI/Antd";
import { BundleLoader } from "../../../Components/Placeholder";
import { tNow } from "../../../Language/useT";
const ExpenseForm=lazy(()=> import("./ExpenseForm"));

const AddExpenseModal = (props) => {
  const { addExpenseModal, handleExpenseModal, ...formProps } = props;
  return (
    <>
      <StyledModal
        //title={tNow("Declaratie")}
        title={<FormattedMessage
          id="app.expense"
          defaultMessage="Expense"
        />}
        width="min(1050px, calc(100vw - 24px))"
        visible={addExpenseModal}
        maskClosable={false}
        destroyOnClose
        maskStyle={{ backgroundColor: "rgba(1, 30, 71,0.7)" }}
        onCancel={() => handleExpenseModal(false)}
        style={{ top: 40 }}
        footer={null}
      >
        <Suspense fallback={<BundleLoader />}>
          <ExpenseForm />
        </Suspense>
      </StyledModal>
    </>
  );
};

export default AddExpenseModal;
