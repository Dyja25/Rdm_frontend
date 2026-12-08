import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { Button, message } from "antd";
import { MainWrapper, FlexContainer } from "../../../Components/UI/Layout";
import "../../../Components/UI/Elements/Spacer.jsx";
import TextInput from "../../../Components/UI/Elements/TextInput.jsx";
import "../../../Components/UI/Elements/Title.jsx";
import "formik";
import "../../../Components/Forms/Formik/SelectComponent";
import SingleDepartment from "./SingleDepartment";
import {
  getDepartments,
  addDepartments,
  // removeDepartments,
  updateDepartments,
} from "./DepartmentAction";
import {
  getSectors,

} from "../Sectors/SectorsAction";
import "axios";
import "../../../Config/Auth";
import Select from "../../../Components/UI/Elements/SelectInput.jsx";
import { FormattedMessage } from "react-intl";

import { tNow } from "../../../Language/useT";
const { Option } = Select;

class Department extends Component {
  constructor(props) {
    super(props);
    this.state = {
      linkedDepartments: [],
      isTextInputOpen: false,
      addingDepartment: false,
      departmentName: "",
      singleDepartment: "",
      sectorId:"",
      editInd:true,

    };
  }

  toggleInput = () =>
    this.setState((prevState) => ({
      isTextInputOpen: !prevState.isTextInputOpen,
    }));
  handleChange = ({ target: { name, value } }) =>
    this.setState({ [name]: value });

  handleSectorId = (value) =>
    this.setState({ sectorId: value });

  handleAddDepartment = () => {
    const { addDepartments, departments, addingDepartments } = this.props;
    const { sectorId, editInd } = this.state;
    const departmentName = this.state.departmentName.trim();
    if (addingDepartments || !departmentName) return;
    if (departments.some(item => item.departmentName?.trim().toLowerCase() === departmentName.toLowerCase())) {
      message.error(tNow("Deze afdeling bestaat al."));
      return;
    }
    addDepartments({ departmentName, sectorId, editInd }, status => {
      if (status === "success") this.setState({ departmentName: "", sectorId: "", isTextInputOpen: false });
      else message.error(tNow("De afdeling kon niet worden opgeslagen. Je invoer is behouden."));
    });
  };
  // handleDeleteDepartment = (id) => {
  //   this.props.removeDocuments(id);
  //   this.setState({ documentTypeName: "", singleDocument: "" });
  // };
  handleUpdateDepartment = (departmentId, departmentName, sectorId,sectorName, editInd,cb) => {
    this.props.updateDepartments(departmentId, departmentName, sectorId,sectorName,editInd,cb);
    this.setState({ departmentName: "", singleDepartment: "" ,sectorId:"",sectorName:"",editInd:true});
  };
  // getLinkedDocuments = () => {
  //   axios
  //     .get(`${base_url}/opportunity/source/linkedSources`, {
  //       headers: {
  //         Authorization: "Bearer " + sessionStorage.getItem("token") || "",
  //       },
  //     })
  //     .then((res) => {
  //       console.log(res);
  //       this.setState({ linkedSources: res.data });
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //     });
  // };

  componentDidMount() {
    const { getDepartments,getSectors } = this.props;
    console.log();
    getDepartments(getDepartments);
    getSectors();
  }
  render() {
    const {
      fetchingDepartments,
      fetchingDepartmentsError,
      departments,
      addingDepartments,
      updatingDepartments,
      values,

    } = this.props;
    const {
      isTextInputOpen,
      departmentName,
      singleDepartment,
      linkedDepartments,
      sectorId
    } = this.state;
    if (fetchingDepartments) return <p>{tNow("Laden…")}</p>;
    if (fetchingDepartmentsError) return <p>{tNow("Fout…")}</p>;

    return (
      <>
        <FlexContainer flexWrap="nowrap">
          <MainWrapper
            style={{
              flexBasis: "100%",
              // height: "30.625em",
              overflow: "auto",
              color: "#FFFAFA",
            }}
          >
            <FlexContainer flexDirection="column">
              {/* <Title style={{ padding: 8 }}>{tNow("Functietitel")}</Title> */}
              <MainWrapper style={{ minHeight: "5em", marginTop: "0.625em" }}>
                {departments.length > 0 ?
                  departments.map((department, i) => (
                    <SingleDepartment
                      key={i}
                      value={singleDepartment}
                      name="singleDepartment"
                      department={department}
                      linkedDepartments={linkedDepartments}
                      updatinDepartments={updatingDepartments}
                      handleChange={this.handleChange}
                      handleSectorId={this.handleSectorId}
                      handleUpdateDepartment={this.handleUpdateDepartment}
                      sectors={this.props.sectors}
                      // handleDeleteDepartment={this.handleDeleteDepartment}
                    />
                  )) : <p role="status">{tNow("Nog geen afdelingen ingesteld.")}</p>}
              </MainWrapper>
            </FlexContainer>
            {isTextInputOpen ? (
              <FlexContainer className="rdm-department-editor">
              <div><label htmlFor="rdm-department-name">{tNow("Naam afdeling")}</label>
              <TextInput
                  id="rdm-department-name" placeholder={tNow("Bijv. Recruiter")}
                  name="departmentName"
                  value={departmentName}
                  onChange={this.handleChange}
                  width={"100%"}
                />
              </div>
              <div><label htmlFor="rdm-department-sector">{tNow("Sector")}</label>
              <Select
                 style={{ width:"100%"}}
               id="rdm-department-sector" value={this.state.sectorId || undefined} placeholder={tNow("Kies een sector")} allowClear
               onChange={this.handleSectorId}
               >
                            {this.props.sectors.map((item) => {
                                return <Option key={item.sectorId} value={item.sectorId}>{item.sectorName} </Option>;
                            })}
               </Select>
              </div>
              <div className="rdm-department-actions">
              <Button
                  type="primary"
                  htmlType="submit"
                  disabled={!departmentName.trim() || addingDepartments}
                  loading={addingDepartments}
                  onClick={this.handleAddDepartment}
                  // style={{ marginRight: "0.125em" }}
                >
                  {/* Save */}
                  <FormattedMessage
                                        id="app.save"
                                        defaultMessage="Save"
                                      />
                </Button>
                <Button type="primary" ghost onClick={this.toggleInput}>
                  {/* Cancel */}
                                      <FormattedMessage
                                        id="app.cancel"
                                        defaultMessage="Cancel"
                                      />
                </Button>
              </div>
              </FlexContainer>
            ) : (
              <>
                <FlexContainer justifyContent="flex-end">
                  <Button
                    type="primary"
                    ghost
                    htmlType="button"
                    loading={addingDepartments}
                    onClick={this.toggleInput}
                  >
                    {/* Add More */}
                    <FormattedMessage
                      id="app.addtype"
                      defaultMessage="Afdeling toevoegen"
                    />
                  </Button>
                </FlexContainer>
              </>
            )}
          </MainWrapper>
          {/* <MainWrapper>
            <div className="rdm-help-card">
              <p className="rdm-help-note">
                Beheer hier de waarden van deze lijst. Ze verschijnen als keuzes in formulieren
                binnen de organisatie. Een waarde die al in gebruik is, kan mogelijk niet worden verwijderd.
              </p>
            </div>
          </MainWrapper> */}
        </FlexContainer>
      </>
    );
  }
}

const mapStateToProps = ({ departments,sector }) => ({
  addingDepartments: departments.addingDepartments,
  addingDepartmentsError: departments.addingDepartmentsError,
  departments: departments.departments,

  // removingDepartments: departments.removingDepartments,
  // removingDepartmentsError: departments.removingDepartmentsError,
    updatinDepartments: departments.updatingDepartments,
    updatingDepartmentsError: departments.updatingDepartmentsError,
  fetchingDepartments: departments.fetchingDepartments,
  fetchingDepartmentsError:departments.fetchingDepartmentsError,
  sectors:sector.sectors,
});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      getDepartments,
      addDepartments,
      // removeDepartments,
      updateDepartments,
      getSectors,
    },
    dispatch
  );
export default connect(mapStateToProps, mapDispatchToProps)(Department);
