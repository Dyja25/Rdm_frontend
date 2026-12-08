import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
// import { getEmailCredentials } from "../../../../../Settings/Email/EmailAction";
import {
  StyledTable,
  StyledPopconfirm,
} from "../../../../../../Components/UI/Antd";
import "../../../../../../Components/Placeholder";
import "../../../../ProfileAction";
import "./AddEducationModal";
import { base_url } from "../../../../../../Config/Auth";
import {
  getEducationDetails,
  setEditEducation,
} from "../../../../ProfileAction";
import { handleUpdateEducationModal } from "../../../../ProfileAction";
import UpdateEducationModal from "./UpdateEducationModal";
import "../../../../../../Components/Utils";
import "dayjs";
import { deleteEducationTable } from "../../../../ProfileAction";
import { FormattedMessage } from "react-intl";
import { tNow } from "../../../../../../Language/useT";
class EducationTable extends Component {
  componentDidMount() {    
      this.props.getEducationDetails(this.props.employeeId);  
  }

  render() {
    console.log(this.props.employeeId);
    const {
      eduDetails,
      fetchingEducationDetails,
      fetchingEducationDetailsError,
      handleUpdateEducationModal,
      updateEducationModal,
      singleEmployee,
      setEditEducation,
      employeeId,
      deleteEducationTable,
    } = this.props;
    console.log(employeeId);

    const columns = [
      {
        //title: tNow("Opleidingstype"),
        title: (
          <FormattedMessage
            id="app.educationtype"
            defaultMessage="Education Type"
          />
        ),
        dataIndex: "educationType",
        // width: "35%"
      },
      {
        //title: tNow("Opleiding"),
        title: (
          <FormattedMessage id="app.coursename" defaultMessage="Course Name" />
        ),
        dataIndex: "courseName",
      },
      // {
      //   title: tNow("Opleidingsvorm"),
      //   dataIndex: "courseType",
      // },
      {
        //title: tNow("Jaar van afronding"),
        title: (
          <FormattedMessage
            id="app.yearofpassing"
            defaultMessage="Year of Passing"
          />
        ),
        dataIndex: "yearOfPassing",
        // render: (name, item, i) => {
        //   return <span>{dayjs(item.yearOfPassing).format("LL")}</span>;
        // },
      },
      {
        //title: tNow("Onderwijsinstelling"),
        title: (
          <FormattedMessage
            id="app.universityinstitutename"
            defaultMessage="University/Institute Name"
          />
        ),
        dataIndex: "university",
      },
      // {
      //   title: tNow("Specialisatie"),
      //   dataIndex: "specialization",
      // },
      {
        //title: tNow("Behaald resultaat"),
        title: (
          <FormattedMessage
            id="app.markssecured"
            defaultMessage="Marks Secured"
          />
        ),
        dataIndex: "marksSecured",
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
              onClick={() => {
                //debugger
                // this.props.setEmail(item);
                setEditEducation(item);
                handleUpdateEducationModal(true);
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
              onConfirm={() => deleteEducationTable(item.id)}
            >
              <div type="delete" style={{ cursor: "pointer", color: "red" }} />
              {/* <Button type="primary" className='edit_hover_class' icon="delete"  /> */}
            </StyledPopconfirm>
          );
        },
      },
    ];

    // if (fetchingEducationDetailsError) {
    //   return <APIFailed />;
    // }
    return (
      <>
        {/* {emailCredential && ( */}
        <StyledTable
          // rowKey="opportunityId"
          columns={columns}
          dataSource={eduDetails}
          loading={fetchingEducationDetails}
          loadError={fetchingEducationDetailsError}
          onChange={console.log("task onChangeHere...")}
          expandedRowRender={(record) => {
            return (
              <>
                <p>{record.courseType || ""}</p>
                <p>{record.specialization || ""}</p>
              </>
            );
          }}
        />

        <UpdateEducationModal
          updateEducationModal={updateEducationModal}
          handleUpdateEducationModal={handleUpdateEducationModal}
        />
      </>
    );
  }
}

const mapStateToProps = ({ profile, employee }) => ({
  eduDetails: profile.eduDetails,
  updateEducationModal: profile.updateEducationModal,
  fetchingEducationDetails: profile.fetchingEducationDetails,
  fetchingEducationDetailsError: profile.fetchingEducationDetailsError,

});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      getEducationDetails,
      handleUpdateEducationModal,
      setEditEducation,
      deleteEducationTable,
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(EducationTable);
