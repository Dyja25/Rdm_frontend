import { Suspense, Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { FormattedMessage } from "react-intl";
import { Button } from "antd";
// import { RightSquareOutlined, ToTopOutlined } from '@ant-design/icons';
import { Formik, Form, Field } from "formik";
import { StyledModal } from "../../../../../../../Components/UI/Antd";
import Spacer from "../../../../../../../Components/UI/Elements/Spacer.jsx";
import "../../../../../../../Components/UI/Elements/StyledLabel.jsx";
import SearchSelect from "../../../../../../../Components/Forms/Formik/SearchSelect";
import "../../../../../../../Components/Forms/Formik/SelectComponent";
import "../../../../../../../Components/Forms/Formik/DocumentUpload";
import { InputComponent } from "../../../../../../../Components/Forms/Formik/InputComponent";
import { TextareaComponent } from "../../../../../../../Components/Forms/Formik/TextareaComponent";
import * as Yup from "yup";
import {
  handleDocumentUploadModal,
  addEmployeeDocument,
  getEmployeeDocument
} from "../../../../../EmployeeAction";
// import { getOppoStages, getLevels } from "../../Settings/SettingsAction";
import { FlexContainer } from "../../../../../../../Components/UI/Layout";
import DragableUpload from "../../../../../../../Components/Forms/Formik/DragableUpload";
import "../../../../../../../Components/Forms/Formik/LazySelect";
import "../../../../../../../Config/Auth";

import { tNow } from "../../../../../../../Language/useT";
const ButtonGroup = Button.Group;
const documentSchema = Yup.object().shape({
  // documentTitle: Yup.string().required("This field is required !"),
  documentId: Yup.string().required("Input needed !"),
  // documentDescription: Yup.string().required("This field is required !"),
  // stageId: Yup.string().required("This field is required !")
});
class AddDocumentModal extends Component {
  constructor(props) {
    super(props);
    this.state = {
      documentshare: false,
      approvalAbove: false,
      ownerAbove: "Specific",
      selectedownerAbove: "Specific",
      data: [1],
    };
  }
  handleButtonClick = () => {
    console.log(length);
    let length = this.state.data.length;
    this.setState({ data: [...this.state.data, length + 1] });
  };

  handleChange = (checked) => {
    this.setState({
      documentshare: checked,
    });
    console.log(this.state.documentshare);
  };
  handleAboveChange = (data) => {

    this.setState({ ownerAbove: data });
    this.setState({ selectedownerAbove: data });
  };
  handleClose = () => {
    //debugger
    const { handleDocumentUploadModal } = this.props;
    //debugger
    this.setState(
      {
        documentshare: this.state.documentshare ? false : false,
        approvalAbove: this.state.approvalAbove ? false : false,
      },
      handleDocumentUploadModal(false)
    );
  };
  callback = () => {
    const {
      opportunity,
      getOpportunityDocument,
      handleDocumentUploadModal,
    } = this.props;
     this.props.getEmployeeDocument(this.props.employeeId);
    // getOpportunityDocument(opportunity.opportunityId);
    handleDocumentUploadModal(false);
  };
  //   componentDidMount() {
  //     this.props.getOppoStages();
  //     this.props.getLevels();
  //   }
  handleApprovalAboveChange = (checked) => {
    this.setState({
      approvalAbove: checked,
    });
  };
  render() {
    console.log(this.state.data);
    const {
      opportunity,
      documentUploadModal,
      handleDocumentUploadModal,
      addOpportunityDocument,
      adddingDocumentByOpportunityId,
      oppoStages,
      subscriptionType,
      handleButtonClick,
      organization,
    } = this.props;

    // const currentoppStage = opportunity.stageMapper
    //   // .filter(data => data.stageName !== "Won" && data.stageName !== "Lost")
    //   .map((item) => {
    //     return {
    //       label: item.stageName || "",
    //       value: item.stageId,
    //     };
    //   });
    // const type = [{ docName: "uyg", docId: "89" }]
    // const typesdata = type
    //   .map((item) => {
    //     return {
    //       label: item.docName || "",
    //       value: item.docId,
    //     };
    //   });
    // console.log(currentoppStage);
    return (
      <>
        <StyledModal
          // title={tNow("Document")}
          title={
            <FormattedMessage id="app.document" defaultMessage="Document" />
          }
          width="65vw"
          visible={documentUploadModal}
          destroyOnClose
          maskClosable={false}
          style={{ top: 40 }}
          maskStyle={{ backgroundColor: "rgba(1, 30, 71,0.7)" }}
          onCancel={() => this.handleClose()}
          footer={null}
        >
          <Suspense fallback={""}>
            <Formik
              // enableReinitialize
              initialValues={{
                documentTypeId: "",
                documentName: "", //input
                documentDescription: "",
                // levelType:
                //   this.state.approvalAbove === true ? "Above" : "Specific",
                // type:
                //   this.state.documentshare === true ? "Public" : "Confidential",
                // stageId: "",
                employeeId: this.props.employeeId,
                documentId: ""
              }}
              validationSchema={documentSchema}
              onSubmit={(values, { resetForm }) => {
                console.log(values);
                this.props.addEmployeeDocument(
                  // values.documentId,

                  {
                    ...values,
                    // type:
                    //   this.state.documentshare === true
                    //     ? "Public"
                    //     : "Confidential",
                    // levelType:
                    //   this.state.approvalAbove === true ? "Above" : "Specific",
                  },
                  this.callback
                );
                resetForm();
              }}
            >
              {({
                errors,
                touched,
                isSubmitting,
                setFieldValue,
                setFieldTouched,
                values,
                ...rest
              }) => (
                <Form className="form-background">
                  <div
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: "45%",
                      }}
                    >
                      <Field
                        name="documentId"
                        isRequired
                        component={DragableUpload}
                      // component={DocumentUpload}
                      />
                      {errors.documentId && (
                        <p style={{ color: "tomato", fontWeight: 600 }}>
                          {errors.documentId}
                        </p>
                      )}
                      <Spacer />
                      <Spacer />
                      <Field
                        name="documentTypeId"
                        selectType="documentTypeName"
                        // label={tNow("Type")}
                        label={
                          <FormattedMessage
                            id="app.type"
                            defaultMessage="Type"
                          />
                        }
                        // isRequired
                        component={SearchSelect}
                        isColumn

                        value={values.documentId}
                        // defaultValue={{ label: firstName, value: documentId }}
                        inlineLabel
                        style={{ flexBasis: "80%" }}
                      />
                    </div>
                    <div
                      style={{
                        height: "100%",
                        width: "45%",
                      }}
                    >
                      <Field
                        name="documentTitle"
                        //label={tNow("Naam")}
                        label={
                          <FormattedMessage
                            id="app.name"
                            defaultMessage="Name"
                          />
                        }
                        width={"100%"}
                        isColumn
                        component={InputComponent}
                        style={{ height: "2em"}}
                      />
                      <Spacer />
                      <Field
                        name="documentDescription"
                        //label={tNow("Omschrijving")}
                        label={
                          <FormattedMessage
                            id="app.description"
                            defaultMessage="Description"
                          />
                        }
                        isRequired
                        isColumn
                        width={"100%"}
                        component={TextareaComponent}
                        style={{ height: "5em"}}
                      />
                      <Spacer style={{ marginBottom: "0.9375em" }} />

                      {/* <FlexContainer>
                        <StyledLabel>{tNow("Delen")}</StyledLabel>
                        <Switch
                          style={{ width: "6.25em", marginLeft: "0.625em" }}
                          onChange={this.handleChange}
                          checked={this.state.documentshare}
                          checkedChildren="Public"
                          unCheckedChildren="Private"
                        />
                      </FlexContainer> */}
                      {/* <Spacer /> */}
                      {/* {!this.state.documentshare && this.props.testShow && (
                        <p>{tNow("Wordt gedeeld met de eigenaar van de opportunity")}</p>
                      )}
                      <Spacer />
                      {this.state.documentshare && (
                        <FlexContainer
                          justifyContent="space-between"
                          style={{ width: "100%", marginBottom: "8%" }}
                        >
                          {organization &&
                            organization.subscriptionType ===
                            "FREE" && (
                              <div style={{ marginTop: "6%" }}>
                              </div>
                            )}
                          {organization &&
                            organization.subscriptionType !==
                            "FREE" && (
                              <Tooltip
                                title={
                                  organization.subscriptionType !==
                                    "FREE"
                                    ? "Upgrade to Professional+ for multiple sharing "
                                    : ""
                                }
                              >
                                <div style={{ marginTop: "6%" }}>
                                </div>
                              </Tooltip>
                            )}
                          {this.state.data.map(() => {
                            return (
                              <>
                                <div
                                  style={{ width: "46%", marginRight: "0.625em" }}
                                >
                                  <Field
                                    inlineLabel
                                    name="department"
                                    label={tNow("Functie")}
                                    isRequired
                                    isColumn
                                    margintop={"0.25em"}
                                    style={{ flexBasis: "80%" }}
                                    // selectType="department"
                                    // component={SearchSelect}
                                  />
                                </div>
                                <div>
                                  <StyledLabel>{tNow("Niveau")}</StyledLabel>
                                  <FlexContainer
                                    justifyContent="space-between"
                                    style={{ marginTop: "0.25em" }}
                                  >
                                    <ButtonGroup>
                                      <Tooltip title={tNow("Specifiek")}>
                                        <Button
                                          onClick={() =>
                                            this.handleAboveChange("Specific")
                                          }
                                          style={{
                                            fontSize: "1.125em",
                                            cursor: "pointer",
                                            padding: "0em 0.4375em",
                                            backgroundColor:
                                              this.state.selectedownerAbove ===
                                                "Specific"
                                                ? "Orange"
                                                : null,
                                            color:
                                              this.state.selectedownerAbove ===
                                                "Specific"
                                                ? "white"
                                                : "rgba(0, 0, 0, 0.65)",
                                          }}
                                        >
                                          <Icon type="right-square" />
                                        </Button>
                                      </Tooltip>
                                      <Tooltip title={tNow("Hierboven")}>
                                        <Button
                                          onClick={() =>
                                            this.handleAboveChange("Above")
                                          }
                                          style={{
                                            fontSize: "1.125em",
                                            padding: "0em 0.4375em",
                                            cursor: "pointer",
                                            backgroundColor:
                                              this.state.selectedownerAbove ===
                                                "Above"
                                                ? "Orange"
                                                : null,
                                            color:
                                              this.state.selectedownerAbove ===
                                                "Above"
                                                ? "white"
                                                : "rgba(0, 0, 0, 0.65)",
                                          }}
                                        >
                                         <Icon type="ToTopOutlined" />
                                        </Button>
                                      </Tooltip>{" "}
                                    </ButtonGroup>
                                  </FlexContainer>
                                </div>
                                <div style={{ width: "22%", marginTop: "0.1875em" }}>
                                  <Field
                                    isRequired
                                    name="level"
                                    isColumn
                                    selectType="level"
                                    // component={SearchSelect}
                                    inlineLabel
                                    marginTop={"0.25em"}
                                  />
                                </div>
                              </>
                            );
                          })}
                        </FlexContainer>
                      )} */}
                    </div>
                  </div>

                  <Spacer />
                  <FlexContainer justifyContent="flex-end">
                    <Button
                      htmlType="submit"
                      type="primary"
                 loading={this.props.addingDocumentByEmployeeId}
                    >
                      <FormattedMessage
                        id="app.submit"
                        defaultMessage="Submit"
                      />
                    </Button>
                  </FlexContainer>
                </Form>
              )}
            </Formik>
          </Suspense>
        </StyledModal>
      </>
    );
  }
}
// const DocumentUploadModal = (props) => {
//     console.log(props)

// }

const mapStateToProps = ({ opportunity, settings, auth, employee }) => ({
  //   opportunity: opportunity.opportunity,
  //   oppoStages: settings.oppoStages,
  //   documentUploadModal: opportunity.documentUploadModal,
  //   adddingDocumentByOpportunityId: opportunity.adddingDocumentByOpportunityId,
  //   department: auth.userDetails.department,
  organization:
    auth.userDetails &&
    auth.userDetails.metaData &&
    auth.userDetails.metaData.organization,
    addingDocumentByEmployeeId:employee.addingDocumentByEmployeeId,
  employeeId: employee.singleEmployee.employeeId,
  //   subscriptionType: auth.userDetails.metaData.organization.subscriptionType,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      handleDocumentUploadModal,
      addEmployeeDocument,
      getEmployeeDocument
      //   addOpportunityDocument,
      //   getOpportunityDocument,
      //   getOppoStages,
      //   getLevels,
    },
    dispatch
  );
export default connect(mapStateToProps, mapDispatchToProps)(AddDocumentModal);
