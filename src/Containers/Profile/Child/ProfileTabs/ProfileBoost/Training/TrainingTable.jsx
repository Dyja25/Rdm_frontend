import { Component } from "react";
import { connect } from "react-redux";
import { FormattedMessage } from "react-intl";
import { bindActionCreators } from "redux";
import {
  StyledTable,
  StyledPopconfirm,
} from "../../../../../../Components/UI/Antd";
// import { BundleLoader } from "../../../../../../../Components/Placeholder";
import { getTrainingDetails, setEditTraining, handleUpdateTrainingModal } from "../../../../ProfileAction";
import { deleteTrainingTable } from "../../../../ProfileAction";
import UpdateTrainingModal from "./UpdateTrainingModal";
import dayjs from "dayjs";
import { base_url } from "../../../../../../Config/Auth";


import { tNow } from "../../../../../../Language/useT";
class TrainingTable extends Component {
  componentDidMount() {
    const { getTrainingDetails, employeeId } = this.props;
    getTrainingDetails(employeeId);
  }
  render() {
    console.log(this.props.training);
    const {
      training,
      fetchingTrainingDetails,
      fetchingTrainingDetailsError,
      handleUpdateTrainingModal,
      updateTrainingModal,
      setEditTraining,
      deleteTrainingTable,
    } = this.props;

    const columns = [
      {
        //title: " Course Name",
        title: (
          <FormattedMessage id="app.coursename" defaultMessage=" Course Name" />
        ),
        dataIndex: "courseName",
        // width: "35%"
      },
      {
        //title: tNow("Startdatum"),
        title: (
          <FormattedMessage id="app.startdate" defaultMessage="Start Date" />
        ),
        dataIndex: "startDate",
        render: (name, item, i) => {
          return <span>{dayjs(item.startDate).format("LL")}</span>;
        },
      },
      {
        //title: tNow("Einddatum"),
        title: <FormattedMessage id="app.enddate" defaultMessage="End Date" />,
        dataIndex: "endDate",
        render: (name, item, i) => {
          return <span>{dayjs(item.endDate).format("LL")}</span>;
        },
      },
      {
        // title: tNow("Organisatie of instelling"),
        title: (
          <FormattedMessage
            id="app.organizationInstitution"
            defaultMessage="Organization/Institution"
          />
        ),
        dataIndex: "organization",
      },
      {
        //title: tNow("Cijfer"),
        title: <FormattedMessage id="app.grade" defaultMessage="Grade" />,
        dataIndex: "grade",
      },
      {
        //title: tNow("Behaald resultaat"),
        title: (
          <FormattedMessage
            id="app.type"
            defaultMessage="Type"
          />
        ),
        // dataIndex: "marksSecured",
      },
      {
        title: "",
        dataIndex: "documentId",
        width: "9%",
        render: (name, item, i) => {
          return (
            <>
              {item.documentId ? (
                <a
                  href={`${base_url}/document/${item.documentId}`}
                  target="_blank"
                >
                  <div
                    type="download"
                    // onClick={() => startDownload()}
                    style={{ cursor: "pointer" }}
                  />
                </a>
              ) : null}
            </>
          );
        },
      },

      {
        title: "",
        dataIndex: "documentId",
        render: (name, item, i) => {
          //debugger
          return (
            <div
              type="edit"
              style={{ cursor: "pointer" }}
              // onClick={() => handleUpdateTrainingModal(true)}
              onClick={() => {
                setEditTraining(item);
                handleUpdateTrainingModal(true);
              }}
            />
          );
        },
      },
      {
        title: "",
        dataIndex: "id",
        width: "2%",
        render: (name, item, i) => {
          return (
            <StyledPopconfirm
              title={tNow("Wil je dit verwijderen?")}
              onConfirm={() => deleteTrainingTable(item.id)}
            >
              <div type="delete" style={{ cursor: "pointer", color: "red" }} />
              {/* <Button type="primary" className='edit_hover_class' icon="delete"  /> */}
            </StyledPopconfirm>
          );
        },
      },
    ];

    // if (fetchingTrainingDetailsError) {
    //   return <APIFailed />;
    // }
    return (
      <>
        {/* {emailCredential && ( */}
        <StyledTable
          columns={columns}
          dataSource={training}
          loading={fetchingTrainingDetails}
          loadError={fetchingTrainingDetailsError}
          onChange={console.log("task onChangeHere...")}
        />
        <UpdateTrainingModal
          updateTrainingModal={updateTrainingModal}
          handleUpdateTrainingModal={handleUpdateTrainingModal}
        />
      </>
    );
  }
}

const mapStateToProps = ({ profile, employee }) => ({
  training: profile.trainingDetails,
  fetchingTrainingDetails: profile.fetchingTrainingDetails,
  fetchingTrainingDetailsError: profile.fetchingTrainingDetailsError,
  updateTrainingModal: profile.updateTrainingModal,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      getTrainingDetails,
      handleUpdateTrainingModal,
      setEditTraining,
      deleteTrainingTable,
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(TrainingTable);
