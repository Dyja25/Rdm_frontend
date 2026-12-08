import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { FormattedMessage } from "react-intl";
import { Button, Tooltip } from "antd";
import { Formik, Form, Field, FastField } from "formik";
import Spacer from "../../../../../../../Components/UI/Elements/Spacer.jsx";
import "../../../../../../../Components/UI/Elements/StyledLabel.jsx";
import { InputComponent } from "../../../../../../../Components/Forms/Formik/InputComponent";
import { TextareaComponent } from "../../../../../../../Components/Forms/Formik/TextareaComponent";
import * as Yup from "yup";
import { FlexContainer } from "../../../../../../../Components/UI/Layout";
import DragableUpload from "../../../../../../../Components/Forms/Formik/DragableUpload";
import { SelectComponent } from "../../../../../../../Components/Forms/Formik/SelectComponent";
// import { DatePicker } from "../../../../../../Components/Forms/Formik/DatePicker";
// import ButtonGroup from "antd/lib/button/button-group";
// import dayjs from "dayjs";

import { updateDocumentDetails } from "../../../../../../Profile/ProfileAction";
import { tNow } from "../../../../../../../Language/useT";
// import { profileReducer } from "../../../../ProfileReducer";

function onChange(date) {}

const documentSchema = Yup.object().shape({
  documentId: Yup.string().required("Input needed !"),
});
class UpdatePersonalDetailsDocumentForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      active: "Full Time",
    };
  }
  glassButtoClick = (type) => {
    this.setState({ active: type });
    // alert(this.state.active)
  };

  render() {
    const { updatingPersonalDocumentDetails } = this.props;
    return (
      <>
        <Formik
          // enableReinitialize
          initialValues={{
            employeeId: this.props.employeeId,
            id: this.props.setEditingDocument.id,
            idNo: this.props.setEditingDocument.idNo || "",
            idType: this.props.setEditingDocument.idType || "",
          }}
          onSubmit={(values, { resetForm }) => {
            console.log(values);
            this.props.updateDocumentDetails(
              values,
              this.props.employeeId,
              resetForm()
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
                style={{
                  display: "flex",
                  width: "100%",
                  height: "100%",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    width: "45%",
                      }}
                >
                  <FastField
                    name="idType"
                    type="text"
                    //label={tNow("Type")}
                    label={
                      <FormattedMessage id="app.type" defaultMessage="Type" />
                    }
                    options={[
                      "Aadhar Card",
                      "Voter-Id Card",
                      "Driving-License",
                      "Pan Card",
                      "Passport",
                    ]}
                    component={SelectComponent}
                    inlineLabel
                    className="field"
                    isColumn
                    />
                  <Spacer />
                  <div>
                    <Field
                      isRequired
                      name="idNo"
                      type="text"
                      isColumn
                      width={"100%"}
                      //label={tNow("Documentnummer")}
                      label={
                        <FormattedMessage
                          id="app.idNo"
                          defaultMessage="Document ID number"
                        />
                      }
                      component={InputComponent}
                      inlineLabel
                      />
                  </div>
                </div>

                <div
                  style={{
                    width: "45%",
                     }}
                >
                  <Field
                    name="documentId"
                    isRequired
                    component={DragableUpload}
                  />
                  <Spacer />

                  <Field
                    name="documentTitle"
                    //label={tNow("Naam")}
                    label={
                      <FormattedMessage
                        id="app.documentTitle"
                        defaultMessage="Name of Document"
                      />
                    }
                    width={"100%"}
                    isColumn
                    component={InputComponent}
                     />
                  <Spacer />
                  <Field
                    name="documentDescription"
                    //label={tNow("Omschrijving")}
                    label={
                      <FormattedMessage
                        id="app.documentDescription"
                        defaultMessage="Description of Document"
                      />
                    }
                    isRequired
                    isColumn
                    width={"100%"}
                    component={TextareaComponent}
                    style={{ height: "5em" }}
                  />
                  <Spacer style={{ marginBottom: "0.9375em" }} />
                </div>
              </div>
              <Spacer style={{ marginTop: "1.25em" }} />
              <FlexContainer justifyContent="flex-end">
                <Button
                  htmlType="submit"
                  type="primary"
                  Loading={updatingPersonalDocumentDetails}
                >
                  <FormattedMessage id="app.submit" defaultMessage="Submit" />
                </Button>
              </FlexContainer>
            </Form>
          )}
        </Formik>
      </>
    );
  }
}
// const DocumentUploadModal = (props) => {
//     console.log(props)

// }

const mapStateToProps = ({ employee, profile }) => ({
  employeeId: employee.singleEmployee.employeeId,
  setEditingDocument: profile.setEditingDocument,
  updatingPersonalDocumentDetails: profile.updatingPersonalDocumentDetails,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators({ updateDocumentDetails }, dispatch);
export default connect(
  mapStateToProps,
  mapDispatchToProps
)(UpdatePersonalDetailsDocumentForm);

function StatusIcon({ type, iconType, tooltip, status, size, onClick, role }) {
  const start = type;
  // console.log(start);
  //////debugger;
  if (status === type) {
    size = "1.875em";
  } else {
    size = "1em";
  }
  return (
    <Tooltip title={tooltip}>
      <Button
        ghost={status !== type}
        style={{
          padding: "0.375em",
          borderColor: "transparent",
          color: status === type ? "#1890ff" : "grey",
        }}
        onClick={onClick}
      >
        <i className={`fas ${iconType}`} style={{ fontSize: "1.375em" }}></i>
      </Button>
    </Tooltip>
  );
}
