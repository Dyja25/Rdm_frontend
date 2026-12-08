import { lazy, Suspense } from "react";
import { FormattedMessage } from "react-intl";
import { StyledModal } from "../../../Components/UI/Antd";
import { BundleLoader } from "../../../Components/Placeholder";
import { tNow } from "../../../Language/useT";
const TaskForm=lazy(()=>import("./TaskForm"));

const AddTaskModal = (props) => {
  const { addTaskModal, handleTaskModal, ...formProps } = props;
  console.log(props.selectedTask);

  return (
    <>
      <StyledModal
        className="rdm-workflow-modal"
        //title={tNow("Taak plannen")}
        title={<FormattedMessage
          id="app.scheduletask"
          defaultMessage="Schedule Task"
        />}
        width={760}
        visible={addTaskModal}
        maskClosable={false}
        destroyOnClose
        maskStyle={{ backgroundColor: "rgba(1, 30, 71,0.7)" }}
        style={{ top: 40 }}
        onCancel={() => handleTaskModal(false)}
        footer={null}
      >
        <Suspense fallback={<BundleLoader />}>
          <TaskForm {...formProps} selectedTask={props.selectedTask} />
        </Suspense>
      </StyledModal>
    </>
  );
};

export default AddTaskModal;
