import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { Button, message } from "antd";
import { MainWrapper, FlexContainer } from "../../../Components/UI/Layout";
import TextInput from "../../../Components/UI/Elements/TextInput.jsx";
import "../../../Components/UI/Elements/Title.jsx";
import SingleDesignation from "./Child/SingleDesignation";
import {
  getDesignations,
  addDesignations,
  // removeDesignations,
  updateDesignations,
} from "./DesignationAction";
import "axios";
import "../../../Config/Auth";
import { FormattedMessage } from "react-intl";

import { tNow } from "../../../Language/useT";
class Designation extends Component {
  constructor(props) {
    super(props);
    this.state = {
      linkedDesignations: [],
      isTextInputOpen: false,
      addingDesignation: false,
      designationType: "",
      type:"",
      singleDesignation: "",
      editInd:true,
    };
  }
  toggleInput = () =>
    this.setState((prevState) => ({
      isTextInputOpen: !prevState.isTextInputOpen,
    }));
  handleChange = ({ target: { name, value } }) =>
    this.setState({ [name]: value });
  handleAddDesignation = () => {
    const { addDesignations, designations } = this.props;
    const { designationType, addingDesignations, isTextInputOpen,editInd } = this.state;
    let designation = { designationType,editInd };

    let exist =
    designations &&
    designations.some((element) => element.designationType == designationType);

    if (exist) {
      message.error(
        "Can't create as another designation type exists with same name!"
      );
    } else {
      addDesignations(designation, () => console.log("add designation callback"));
    }

    this.setState({
      designationType: "",
      singleDesignation: "",
      isTextInputOpen: false,
      editInd:true
    });
  };
  // handleDeleteDesignation = (id) => {
  //   this.props.removeDocuments(id);
  //   this.setState({ documentTypeName: "", singleDocument: "" });
  // };
  handleUpdateDesignation = (designationType,designationTypeId,editInd, cb) => {
    this.props.updateDesignations(designationType,designationTypeId,editInd,  cb);
    this.setState({ designationType: "", singleDesignation: "",editInd:true });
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
    const { getDesignations } = this.props;
    console.log();
    getDesignations();
  }
  render() {
    const {
      fetchingDesignations,
      fetchingDesignationsError,
      designations,
      addingDesignations,
      updatingDesignations,
    } = this.props;
    const {
      isTextInputOpen,
      designationType,
      singleDesignation,
      linkedDesignations,
    } = this.state;
    if (fetchingDesignations) return <p>{tNow("Laden…")}</p>;
    if (fetchingDesignationsError) return <p>{tNow("De gegevens konden niet worden geladen.")}</p>;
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
                {designations.length > 0 ?
                  designations.map((designation, i) => (
                    <SingleDesignation
                      key={i}
                      value={singleDesignation}
                      name="singleDesignation"
                      designation={designation}
                      linkedDesignations={linkedDesignations}
                      updatingDesignations={updatingDesignations}
                      handleChange={this.handleChange}
                      handleUpdateDesignation={this.handleUpdateDesignation}
                      // handleDeleteDocument={this.handleDeleteDocument}
                    />
                  )) : <p role="status">{tNow("Nog geen functietitels ingesteld.")}</p>}
              </MainWrapper>
            </FlexContainer>
            {isTextInputOpen ? (
              <FlexContainer
                alignItems="center"
                style={{ marginLeft: "0.3125em", marginTop: "0.3125em" }}
              >
                <br />
                <br />
                <TextInput
                  placeholder={tNow("Type toevoegen")}
                  name="designationType"
                  value={designationType}
                  onChange={this.handleChange}
                  width="61%"
                  style={{ marginRight: "0.125em",color:"black" }}
                />
                &nbsp;
                <Button
                  type="primary"
                  htmlType="submit"
                  disabled={!designationType}
                  Loading={addingDesignations}
                  onClick={this.handleAddDesignation}
                  style={{ marginRight: "0.125em" }}
                >
                  {/* Save */}
                   <FormattedMessage
                                                          id="app.save"
                                                          defaultMessage="Save"
                                                        />
                </Button>
                &nbsp;
                <Button type="primary" ghost onClick={this.toggleInput}>
                  {/* Cancel */}
                  <FormattedMessage
                                                          id="app.cancel"
                                                          defaultMessage="Cancel"
                                                        />
                </Button>
              </FlexContainer>
            ) : (
              <>
                <br />
                <FlexContainer justifyContent="flex-end">
                  <Button
                    type="primary"
                    ghost
                    htmlType="button"
                    Loading={addingDesignations}
                    onClick={this.toggleInput}
                  >
                    {/* Add Type */}
                    <FormattedMessage
                        id="app.addtype"
                        defaultMessage="Add Type"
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

const mapStateToProps = ({ designations }) => ({
  addingDesignations: designations.addingDesignations,
  addingDesignationsError: designations.addingDesignationsError,
  designations: designations.designations,

  // removingDesignations: designations.removingDesignations,
  // removingDesignationsError: designations.removingDesignationsError,
     updatingDesignations: designations.updatingDesignations,
     updatingDesignationsError: designations.updatingDesignationsError,
  fetchingDesignations: designations.fetchingDesignations,
  fetchingDesignationsError: designations.fetchingDesignationsError,
});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      getDesignations,
      addDesignations,
      // removeDesignations,
       updateDesignations,
    },
    dispatch
  );
export default connect(mapStateToProps, mapDispatchToProps)(Designation);
