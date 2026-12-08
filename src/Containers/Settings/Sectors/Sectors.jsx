import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { FormattedMessage } from "react-intl";
import { Button, message } from "antd";
import { MainWrapper, FlexContainer } from "../../../Components/UI/Layout";
import TextInput from "../../../Components/UI/Elements/TextInput.jsx";
import "../../../Components/UI/Elements/Title.jsx";
import SingleSectors from "./SingleSector";
import {
  getSectors,
  addSectors,
  removeSectors,
  updateSectors,
} from "./SectorsAction";
import "axios";
import "../../../Config/Auth";

import { tNow } from "../../../Language/useT";
class Sectors extends Component {
  constructor(props) {
    super(props);
    this.state = {
      linkedSectors: [],
      isTextInputOpen: false,
      addingSector: false,
      sectorName: "",
      type: "",
      singleSector: "",
      editInd: true,
      currentData: "",
    };
  }
  handleClear = () => {
    this.setState({ currentData: "" });
    this.props.getSectors();
  };
  setCurrentData = (value) => {
    this.setState({ currentData: value });
  };

  handleSearchChange = (e) => {
    // console.log(e.target.value)
    // this.setState({ text: e.target.value });
    this.setState({ currentData: e.target.value });
  };
  toggleInput = () =>
    this.setState((prevState) => ({
      isTextInputOpen: !prevState.isTextInputOpen,
    }));
  handleChange = ({ target: { name, value } }) =>
    this.setState({ [name]: value });
  handleAddSector = () => {
    const { addSectors, sectors } = this.props;
    const { sectorName, editInd, addingSectors, isTextInputOpen } = this.state;
    let sector = { sectorName, editInd };

    let exist =
      sectors && sectors.some((element) => element.sectorName == sectorName);

    if (exist) {
      message.error(
        "Can't create as another sector type exists with same name!"
      );
    } else {
      addSectors(sector, () => console.log("add sector callback"));
    }

    this.setState({
      sectorName: "",
      singleSector: "",
      isTextInputOpen: false,
      editInd: true,
    });
  };
  handleDeleteSector = (sectorId = { sectorId }) => {
    this.props.removeSectors(sectorId);
    this.setState({ sectorName: "", singleSector: "" });
  };
  handleUpdateSector = (sectorName, sectorId, editInd, cb) => {
    this.props.updateSectors(sectorName, sectorId, editInd, cb);
    this.setState({ sectorName: "", singleSector: "", editInd: true });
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
    const { getSectors } = this.props;
    console.log();
    getSectors();
    // this.getLinkedSources();
  }
  render() {
    const {
      fetchingSectors,
      fetchingSectorsError,
      sectors,
      addingSectors,
      updatingSectors,
    } = this.props;
    const {
      isTextInputOpen,
      type,
      sectorName,
      singleSector,
      linkedSectors,
    } = this.state;
    if (fetchingSectors) return <p>{tNow("Laden…")}</p>;
    if (fetchingSectorsError) return <p>{tNow("De gegevens konden niet worden geladen.")}</p>;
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
              {/* <Title style={{ padding: 8 }}>{tNow("Documenttypes")}</Title> */}
              <MainWrapper style={{ minHeight: "5em", marginTop: "0.625em" }}>
                {sectors.length > 0 ?
                  sectors.map((sector, i) => (
                    <SingleSectors
                      key={i}
                      value={singleSector}
                      name="singleSector"
                      sector={sector}
                      linkedSectors={linkedSectors}
                      updatingSectors={updatingSectors}
                      handleChange={this.handleChange}
                      handleUpdateSector={this.handleUpdateSector}
                      handleDeleteSector={this.handleDeleteSector}
                      handleClear={this.handleClear}
                      handleSearchChange={this.handleSearchChange}
                      currentData={this.state.currentData}
                      setCurrentData={this.setCurrentData}
                    />
                  )) : <p role="status">{tNow("Nog geen sectoren ingesteld.")}</p>}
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
                  name="sectorName"
                  value={sectorName}
                  onChange={this.handleChange}
                  width="55%"
                  style={{ marginRight: "0.125em",color:"black" }}
                />
                &nbsp;
                <Button
                  type="primary"
                  htmlType="submit"
                  disabled={!sectorName}
                  Loading={addingSectors}
                  onClick={this.handleAddSector}
                  style={{ marginRight: "0.125em" }}
                >
                  {/* Save */}
                  <FormattedMessage id="app.save" defaultMessage="Save" />
                </Button>
                &nbsp;
                <Button type="primary" ghost onClick={this.toggleInput}>
                  {/* Cancel */}
                  <FormattedMessage id="app.cancel" defaultMessage="Cancel" />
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
                    Loading={addingSectors}
                    onClick={this.toggleInput}
                  >
                    {/* Add More */}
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

const mapStateToProps = ({ sector }) => ({
  addingSectors: sector.addingSectors,
  addingSectorsError: sector.addingSectorsError,
  sectors: sector.sectors,

  removingSectors: sector.removingSectors,
  removingSectorsError: sector.removingSectorsError,
  fetchingSectors: sector.fetchingSectors,
  fetchingSectorsError: sector.fetchingSectorsError,

  updatingSectors: sector.updatingSectors,
  updatingSectorsError: sector.updatingSectorsError,
  // fetchingDocuments: document.fetchingDocuments,
  // fetchingDocumentsError: document.fetchingDocumentsError,
});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      getSectors,
      addSectors,
      removeSectors,
      updateSectors,
    },
    dispatch
  );
export default connect(mapStateToProps, mapDispatchToProps)(Sectors);
