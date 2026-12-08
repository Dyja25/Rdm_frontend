import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { Alert, Button, Empty, message, Input } from "antd";
import "../../../Components/UI/Elements/Title.jsx";
import SingleLibrary from "./SingleLibrary";
import {
  getLibrarys,
  addLibrarys,
  getSkillsRecords,
  // removeLibrarys,
  updateLibrarys,
  searchLibraryName,
} from "./LibraryAction";
import "axios";
import "../../../Config/Auth";
import { FormattedMessage } from "react-intl";
import { tNow } from "../../../Language/useT";
const { Search } = Input;
class Library extends Component {
  constructor(props) {
    super(props);
    this.state = {
      linkedLibrarys: [],
      isTextInputOpen: false,
      addingLibrary: false,
      name: "",
      singleLibrary: "",
      userId:"",
      orgId:"",
      editInd:true,
      currentData:"",
    };
  }
  handleClear = () => {
    this.setState({ currentData: undefined });
    this.props.getLibrarys(this.props.organizationId);
  };
  setCurrentData = (value) => {
    this.setState({ currentData: value });
  };

  handleSearchChange = (e) => {
    // console.log(e.target.value)
    // this.setState({ text: e.target.value });
    this.setState({ currentData: e.target.value })

  };
  toggleInput = () =>
    this.setState((prevState) => ({
      isTextInputOpen: !prevState.isTextInputOpen,
    }));
  handleChange = ({ target: { name, value } }) =>
    this.setState({ [name]: value });
  handleAddLibrary = () => {
    if (this.props.addingLibrarys) return;
    const name = this.state.name.trim();
    if (!name) { message.error('Vul een vaardigheid in.'); return; }
    if (this.props.librarys.some(item => String(item.name || '').trim().toLowerCase() === name.toLowerCase())) {
      message.error('Deze vaardigheid bestaat al.'); return;
    }
    this.props.addLibrarys({ name, editInd: true, userId: this.props.userId, orgId: this.props.organizationId }, () => {
      this.setState({ name: '', singleLibrary: '', isTextInputOpen: false });
    });
  };
  handleSearch = (value = this.state.currentData) => {
    const query = String(value || '').trim();
    if (query) this.props.searchLibraryName(query);
    else this.handleClear();
  };
  // handleDeleteLibrary = (id) => {
  //   this.props.removeDocuments(id);
  //   this.setState({ documentTypeName: "", singleDocument: "" });
  // };
  handleUpdateLibrary = (definationId, name, cb) => {
    if (this.props.updatingLibrarys) return;
    if (!String(name || '').trim()) { message.error('Vul een vaardigheid in.'); return; }
    this.props.updateLibrarys(definationId, name.trim(), () => { this.setState({ singleLibrary: '' }); cb?.(); });
   // let library = { name,userId: this.props.userId, orgId: this.props.organizationId};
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
    const { getLibrarys,organizationId,getSkillsRecords,orgId } = this.props;
    console.log();
    getLibrarys(organizationId);
    getSkillsRecords(orgId)
  }
  render() {
    const {
      fetchingLibrarys,
      fetchingLibrarysError,
      librarys,
      addingLibrarys,
      updatingLibrarys,
    } = this.props;
    const {
      isTextInputOpen,
      name,
      singleLibrary,
      linkedLibrarys,
    } = this.state;
    if (fetchingLibrarys) return <p>{tNow("Laden…")}</p>;
    if (fetchingLibrarysError) return <Alert type="error" showIcon message={tNow("De bibliotheek kon niet worden geladen.")} action={<Button onClick={this.handleClear}>{tNow("Opnieuw proberen")}</Button>} />;
    return (
      <section className="rdm-compact-panel rdm-skill-catalog">
        <div className="rdm-compact-toolbar">
          <Search aria-label={tNow("Vaardigheden zoeken")} placeholder={tNow("Zoek op naam")}
            value={this.state.currentData} onChange={this.handleSearchChange}
            onSearch={this.handleSearch} allowClear enterButton />
          <Button type="primary" onClick={this.toggleInput} disabled={isTextInputOpen}>
            <FormattedMessage id="app.addSkill" defaultMessage="Add skill" />
          </Button>
        </div>
        {isTextInputOpen && (
          <form className="rdm-compact-toolbar rdm-skill-entry" onSubmit={event => { event.preventDefault(); this.handleAddLibrary(); }}>
            <Input aria-label={tNow("Nieuwe vaardigheid")} placeholder={tNow("Nieuwe vaardigheid")}
              name="name" value={name} onChange={this.handleChange} autoFocus />
            <Button onClick={this.toggleInput}>{tNow("Annuleren")}</Button>
            <Button type="primary" htmlType="submit" disabled={!name.trim()} loading={addingLibrarys}>{tNow("Opslaan")}</Button>
          </form>
        )}
        {this.props.fetchingLibrarySearchDataError && <Alert type="error" showIcon message={tNow("Zoeken is mislukt. De eerder geladen lijst staat hieronder.")} />}
        {this.props.addingLibrarysError && <Alert type="error" showIcon message={tNow("Opslaan mislukt. Je invoer is behouden.")} />}
        {this.props.updatingLibrarysError && <Alert type="error" showIcon message={tNow("Wijzigen mislukt. Probeer opnieuw.")} />}
        <div className="rdm-skill-results">
          {librarys.length ? librarys.map(skill => (
            <SingleLibrary key={skill.definationId || skill.name} value={singleLibrary}
              data="singleLibrary" library={skill} linkedLibrarys={linkedLibrarys}
              updatingLibrarys={updatingLibrarys} handleChange={this.handleChange}
              handleUpdateLibrary={this.handleUpdateLibrary} />
          )) : <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={tNow(this.state.currentData ? "Geen vaardigheden gevonden" : "Nog geen vaardigheden")} />}
        </div>
      </section>
    );
  }
}

const mapStateToProps = ({ librarys,auth }) => ({
  addingLibrarys: librarys.addingLibrarys,
  addingLibrarysError: librarys.addingLibrarysError,
  librarys: librarys.librarys,
  // removingLibrarys: librarys.removingLibrarys,
  // removingLibrarysError: librarys.removingLibrarysError,
     updatingLibrarys: librarys.updatingLibrarys,
     skillsRecordData:librarys.skillsRecordData,
     updatingLibrarysError: librarys.updatingLibrarysError,
  fetchingLibrarys: librarys.fetchingLibrarys,
  fetchingLibrarysError: librarys.fetchingLibrarysError,
  fetchingLibrarySearchDataError: librarys.fetchingLibrarySearchDataError,
  userId: auth.userDetails.userId,
  organizationId: auth.userDetails.organizationId,
  orgId: auth.userDetails.organizationId,
});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      getLibrarys,
      getSkillsRecords,
      addLibrarys,
      // removeLibrarys,
       updateLibrarys,
       searchLibraryName,
    },
    dispatch
  );
export default connect(mapStateToProps, mapDispatchToProps)(Library);
