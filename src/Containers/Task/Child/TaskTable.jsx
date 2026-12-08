import React, { lazy } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { FormattedMessage } from "react-intl";
import { Tooltip, Input, Button } from "antd";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";

import dayjs from "dayjs";
import { BundleLoader } from "../../../Components/Placeholder";
import { StyledTable, StyledPopconfirm } from "../../../Components/UI/Antd";
import "../../../Components/UI/Layout";
import {
  getTaskListRangeByUserId,
  deleteTask,
  approveTaskByTaskId,
  rejectTaskByTaskId,
  handleUpdateTaskModal,
  setEditTask,
} from "../TaskAction";
import Highlighter from "react-highlight-words";
import { TaskApprovalTag, TaskPriorityTag, TaskStatusTag, priorityRank } from "./TaskTags.jsx";
import { tNow } from "../../../Language/useT";
import "../../RecruitmentWorkspace/stw-workspace.css";

// Approval tasks come from the backend with technical type names.
const TASK_TYPE_LABELS = { expense: "Declaratie", mileage: "Kilometers", leave: "Verlof", email: "E-mail", call: "Gesprek", event: "Afspraak" };
const taskTypeLabel = (value) => {
  if (!value) return "—";
  const known = TASK_TYPE_LABELS[String(value).toLowerCase()];
  return tNow(known || String(value).charAt(0).toUpperCase() + String(value).slice(1));
};
const UpdateTaskModal=lazy(()=>import("./UpdateTaskModal.jsx"));

class TaskTable extends React.Component {
  componentDidMount() {
    const {
      getTaskListRangeByUserId,
      userDetails: { employeeId },
    } = this.props;
    getTaskListRangeByUserId(employeeId);
  }
  state = {
    searchText: "",
    searchedColumn: "",
    taskFilter: "all",
  };

  getColumnSearchProps = (dataIndex) => ({
    filterDropdown: ({
      setSelectedKeys,
      selectedKeys,
      confirm,
      clearFilters,
    }) => (
      <div style={{ padding: 8 }}>
        <Input
          ref={(node) => {
            this.searchInput = node;
          }}
          placeholder={`Search ${dataIndex}`}
          value={selectedKeys[0]}
          onChange={(e) =>
            setSelectedKeys(e.target.value ? [e.target.value] : [])
          }
          onPressEnter={() =>
            this.handleSearch(selectedKeys, confirm, dataIndex)
          }
          style={{ marginBottom: 8, display: "block" }}
        />

          <Button
            type="primary"
            onClick={() => this.handleSearch(selectedKeys, confirm, dataIndex)}
            // icon={<SearchOutlined />}
            // icon="search"
            size="small"
            style={{ width: 90 }}
          >
             <FormattedMessage
                             id="app.search"
                             defaultMessage="Search"
                            />
          </Button>
          <Button
            onClick={() => this.handleReset(clearFilters)}
            size="small"
            style={{ width: 90 }}
          >
            {/* Reset */}
            <FormattedMessage
                             id="app.reset"
                             defaultMessage="Reset"
                            />
          </Button>
          <Button
            type="link"
            size="small"
            onClick={() => {
              confirm({ closeDropdown: false });
              this.setState({
                searchText: selectedKeys[0],
                searchedColumn: dataIndex,
              });
            }}
          >
            Filter
          </Button>

      </div>
    ),
    filterIcon: (filtered) => (
    //   <Icon type="search" style={{ color: filtered ? '#1890ff' : undefined }} />
    <SearchIcon
  sx={{ color: filtered ? "#1890ff" : "inherit" }}
/>

    ),
    onFilter: (value, record) =>
      record[dataIndex]
        ? record[dataIndex]
          .toString()
          .toLowerCase()
          .includes(value.toLowerCase())
        : "",
    onFilterDropdownVisibleChange: (visible) => {
      if (visible) {
        setTimeout(() => this.searchInput.select(), 100);
      }
    },
    render: (text) =>
      this.state.searchedColumn === dataIndex ? (
        <Highlighter
          highlightStyle={{ backgroundColor: "#ffc069", padding: 0 }}
          searchWords={[this.state.searchText]}
          autoEscape
          textToHighlight={text ? text.toString() : ""}
        />
      ) : (
        text
      ),
  });

  handleSearch = (selectedKeys, confirm, dataIndex) => {
    confirm();
    this.setState({
      searchText: selectedKeys[0],
      searchedColumn: dataIndex,
    });
  };

  handleReset = (clearFilters) => {
    clearFilters();
    this.setState({ searchText: "" });
  };

  render() {
    //debugger;
    const {
      fetchingTaskListRangeByUserId,
      taskListRangeByUserId,
      deleteTask,
      approveTaskByTaskId,
      rejectTaskByTaskId,
      handleUpdateTaskModal,
      updateTaskModal,
      setEditTask,
      userDetails: { employeeId },
    } = this.props;

    const columns = [
      {
        title: <FormattedMessage id="app.priority" defaultMessage="Priority" />,
        dataIndex: "priority",
        width: 110,
        render: (name, item) => <TaskPriorityTag value={item.priority} />,
        sorter: (a, b) => priorityRank(a.priority) - priorityRank(b.priority),
      },
      {
        //title: tNow("Declaratietype"),
        title: <FormattedMessage
          id="app.type"
          defaultMessage="Type"
        />,
        dataIndex: "taskType",
        width: 140,
        render: (name, item, i) => {
          return <span>{taskTypeLabel(item.taskType)}</span>;
        },
      },
      {
        // title: tNow("Naam"),
        title: <FormattedMessage id="app.name" defaultMessage="Name" />,
        dataIndex: "taskName",
        width: 200,
        ...this.getColumnSearchProps('taskName'),
        // render: (name, item, i) => {
        //   return <span>{` ${item.taskName}`}</span>;
        // },
      },
      {
        // title: tNow("Ingediend door"),
        title: <FormattedMessage id="app.submittedby" defaultMessage="Submitted by" />,
        dataIndex: "submittedBy",
        width: 170,
        ...this.getColumnSearchProps('submittedBy'),
        // render: (name, item, i) => {
        //   return <span>{` ${item.submittedBy}`}</span>;
        // },
      },
      {
        // title: tNow("Toegewezen op"),
        title: <FormattedMessage id="app.assignedon" defaultMessage="Assigned on" />,
        dataIndex: "assignedOn",
        width: 130,
        render: (name, item, i) => {
          return <span>{` ${(item.assignedOn && dayjs(item.assignedOn).isValid() ? dayjs(item.assignedOn).format("ll") : "—")}`}</span>;
        },
      },
      {
        // title: tNow("Contactpersoon"),
        title: <FormattedMessage id="app.talent" defaultMessage="Talent" />,
        dataIndex: "candidateName",
        width: 170,
        ...this.getColumnSearchProps('candidateName'),
        // defaultSortOrder: "descend",
      },
      {
        // title: tNow("Start"),
        title: <FormattedMessage id="app.start" defaultMessage="Start" />,
        dataIndex: "startDate",
        width: 170,
        defaultSortOrder: "descend",
        render: (name, item, i) => {
          return <span>{` ${(item.startDate && dayjs(item.startDate).isValid() ? dayjs(item.startDate).format("llll") : "—")}`}</span>;
        },
        // sorter: (a, b) => {
        //   var startDateA = a.startDate;
        //   var startDateB = b.startDate;
        //   return dayjs.utc(startDateA).diff(dayjs.utc(startDateB));
        // },
      },
      {
        // title: tNow("Einde"),
        title: <FormattedMessage id="app.end" defaultMessage="End" />,
        dataIndex: "endDate",
        width: 170,
        render: (name, item, i) => {
          return <span>{` ${(item.endDate && dayjs(item.endDate).isValid() ? dayjs(item.endDate).format("llll") : "—")}`}</span>;
        },
        onFilter: (value, record) => record.endDate.indexOf(value) === 0,
        // sorter: (a, b) => {
        //   var endDateA = a.endDate;
        //   var endDateB = b.endDate;
        //   return dayjs.utc(endDateA).diff(dayjs.utc(endDateB));
        // },
      },
      {
        title: <FormattedMessage id="app.status" defaultMessage="Status" />,
        dataIndex: "taskStatus",
        width: 120,
        render: (name, item) => <TaskStatusTag value={item.taskStatus} />,
      },
      {
        title: "",
        dataIndex: "taskName",
        width: 180,
        render: (name, item) => {
          if (item.taskStatus === "Completed" && !item.approvedInd) {
            return (
              <div className="rdm-task-approval">
                <Button size="small" type="primary" onClick={() => approveTaskByTaskId(item.taskId)}>
                  <FormattedMessage id="app.approve" defaultMessage="Approve" />
                </Button>
                <Button size="small" danger onClick={() => rejectTaskByTaskId(item.taskId)}>
                  <FormattedMessage id="app.reject" defaultMessage="Reject" />
                </Button>
              </div>
            );
          }
          return <TaskApprovalTag value={item.approvedInd} />;
        },
      },
      {
        title: "",
        dataIndex: "documentId",
        width: 56,
        render: (name, item, i) => {
          return (

                <Tooltip title={tNow("Wijzigen")}>
                {/* <Icon
                    type="edit"
                    style={{ cursor: "pointer", fontSize: "12px" }}
                    onClick={() => {
                      this.props.setEditTask(item);
                      handleUpdateTaskModal(true);
                    }}
                  /> */}
                  <EditIcon
  sx={{ cursor: "pointer", fontSize: 12 }}
  onClick={() => {
    this.props.setEditTask(item);
    handleUpdateTaskModal(true);
  }}
/>
                </Tooltip>

          );
        },
      },
      {
        title: "",
        dataIndex: "taskId",
        width: 56,
        render: (name, item, i) => {
          return (
            <StyledPopconfirm
              // title={tNow("Wil je dit verwijderen?")}
              title={<FormattedMessage id="app.doyouwanttodelete" defaultMessage="Do you want to delete?" />}
              onConfirm={() => deleteTask(item.taskId, employeeId)}
            >
              {/* <Icon type="delete" style={{ cursor: "pointer" }} /> */}
              <DeleteIcon
  fontSize="small"
  style={{ cursor: "pointer" }}
/>
            </StyledPopconfirm>
          );
        },
      },
    ];

    if (fetchingTaskListRangeByUserId) {
      return <BundleLoader />;
    }
    const tab = document.querySelector(".ant-layout-sider-children");
    const tableHeight = tab && tab.offsetHeight * 0.75;
    // Key figures and quick filters (design: kerncijfers + filterchips).
    const tasks = Array.isArray(taskListRangeByUserId) ? taskListRangeByUserId : [];
    const today = dayjs().startOf("day");
    const isDone = (item) => /complete|done|afgerond/i.test(String(item.taskStatus || "")) || item.approvedInd === true;
    const dueDay = (item) => (item.endDate ? dayjs(item.endDate).startOf("day") : null);
    const filters = {
      all: () => true,
      open: (item) => !isDone(item),
      today: (item) => !isDone(item) && dueDay(item)?.isSame(today),
      late: (item) => !isDone(item) && dueDay(item)?.isBefore(today),
      done: isDone,
    };
    const count = (key) => tasks.filter(filters[key]).length;
    const visibleTasks = tasks.filter(filters[this.state.taskFilter] || filters.all);
    const chips = [["all", "Alles"], ["open", "Open"], ["today", "Vandaag"], ["late", "Te laat"], ["done", "Afgerond"]];
    return (
      <>
        <section className="rw-workbench-strip stw-task-kpis">
          <div><span>{tNow("Open")}</span><strong>{count("open")}</strong><small>{tNow("nog te doen")}</small></div>
          <div><span>{tNow("Vandaag")}</span><strong>{count("today")}</strong><small>{tNow("deadline vandaag")}</small></div>
          <div><span>{tNow("Te laat")}</span><strong>{count("late")}</strong><small>{tNow("deadline verstreken")}</small></div>
          <div><span>{tNow("Afgerond")}</span><strong>{count("done")}</strong><small>{tNow("klaar of goedgekeurd")}</small></div>
        </section>
        <p className="rdm-form-intro">{tNow("Deze lijst bevat ook goedkeuringsverzoeken voor verlof en declaraties. Goedkeuren of afwijzen wijzigt bij zulke taken ook de status van de gekoppelde aanvraag.")}</p>
        <div className="stw-chips" role="group" aria-label={tNow("Snelfilters")} style={{ marginBottom: 12 }}>
          {chips.map(([key, label]) => (
            <button key={key} type="button" className={this.state.taskFilter === key ? "stw-chip active" : "stw-chip"} aria-pressed={this.state.taskFilter === key} onClick={() => this.setState({ taskFilter: key })}>
              {tNow(label)} ({count(key)})
            </button>
          ))}
        </div>
        <div>
          <StyledTable
            columns={columns}
            dataSource={visibleTasks}
            pagination={false}
            scroll={{ x: 1520, y: tableHeight }}
            // pagination={{
            //   defaultPageSize: 5,
            //   // showSizeChanger: true,
            //   // pageSizeOptions: ["5", "10"]
            // }}
            expandedRowRender={(record) => {
              return (
                <>
                  <p>{record.taskDescription || ""}</p>
                </>
              );
            }}
          />
           <UpdateTaskModal
          updateTaskModal={updateTaskModal}
          handleUpdateTaskModal={handleUpdateTaskModal}
        />
          </div>

      </>
    );
  }
}
const mapStateToProps = ({ auth, task, opportunity }) => ({
  userDetails: auth.userDetails,
  userId: auth.userDetails.userId,
  updateTaskModal: task.updateTaskModal,
  fetchingTaskListRangeByUserId: task.fetchingTaskListRangeByUserId,
  taskListRangeByUserId: task.taskListRangeByUserId,
});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      getTaskListRangeByUserId,
      deleteTask,
      approveTaskByTaskId,
      rejectTaskByTaskId,
      setEditTask,
      handleUpdateTaskModal,
    },
    dispatch
  );

export default
  connect(mapStateToProps, mapDispatchToProps)(TaskTable)
;

function overdue(pendingDays) {
  //debugger;
  if (pendingDays === -1) {
    //debugger;
    return <span style={{ color: "red", fontStyle: "italic" }}>{tNow("1 dag")}</span>;
  }
  if (pendingDays < 0) {
    //debugger;
    return (
      <span style={{ color: "red", fontStyle: "italic" }}>{`${Math.abs(
        pendingDays
      )} Days`}</span>
    );
  }
  if (pendingDays === 1) {
    //debugger;
    return (
      <span
        style={{ color: "#21ce21", fontStyle: "italic" }}
      >{`${pendingDays} Day`}</span>
    );
  }
  if (pendingDays > 0) {
    //debugger;
    return (
      <span
        style={{ color: "#21ce21", fontStyle: "italic" }}
      >{`${pendingDays} Days`}</span>
    );
  }
}
