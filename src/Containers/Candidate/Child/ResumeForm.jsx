import { PureComponent } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import axios from "axios";
import { Button, message } from "antd";
import { FormattedMessage } from "react-intl";

import {
  handleCandidateModal,
  handleCandidateResumeModal,
  addResumeForm,
} from "../CandidateAction";

import { getLibrarys } from "../../../Containers/Settings/Library/LibraryAction";
import { FlexContainer } from "../../../Components/UI/Layout";
import Spacer from "../../../Components/UI/Elements/Spacer.jsx";
import { analyticsConfigurationError, anyalytic_url } from "../../../Config/Auth";

class ResumeForm extends PureComponent {
  state = {
    selectedFile: null,
  };

  componentDidMount() {
    this.props.getLibrarys(this.props.organizationId);
  }

  changeHandler = (event) => {
    this.setState({
      selectedFile: event.target.files[0],
    });
  };

  handleUpload = async () => {
    const file = this.state.selectedFile;

    // ❌ guard tegen 400 error
    if (!file) {
      message.warning("Selecteer eerst een cv-bestand.");
      return;
    }

    if (!anyalytic_url) {
      message.error(analyticsConfigurationError);
      return;
    }

    const token = sessionStorage.getItem("token"); // ✅ sessionStorage fix

    const convertedArray = (this.props.librarys || []).map(
      (item) => item.name
    );
    const skills = convertedArray.toString();

    let formData = new FormData();
    formData.append("file", file);
    formData.append("skills", skills);

    try {
      const res = await axios.post(
        `${anyalytic_url}/pdf/read`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`, // ✅ FIX 401
          },
        }
      );

      console.log("Upload success:", res.data);

      this.props.handleResponseData(res.data);
      this.props.handleCandidateModal(true);
      this.props.handleCandidateResumeModal(false);

      // optioneel redux save
      this.props.addResumeForm(formData);
    } catch (err) {
      message.error("CV analyseren mislukt. Controleer de analyticsservice en probeer opnieuw.");
      console.error(
        "Upload failed:",
        err.response?.data || err.message
      );
    }
  };

  render() {
    return (
      <>
        <div className="rdm-resume-upload">
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={this.changeHandler}
          />

          <div className="rdm-resume-upload-hint">
            <FormattedMessage
              id="app.filesareallowed"
              defaultMessage="Upload Selected File"
            />
          </div>
        </div>

        <Spacer />

        <FlexContainer className="rdm-resume-actions" justifyContent="flex-end">
          <button
            type="button"
            className="rdm-resume-submit"
            onClick={this.handleUpload}
            disabled={!this.state.selectedFile}
          >
            <FormattedMessage
              id="app.uploadSelectedFile"
              defaultMessage="Upload Selected File"
            />
          </button>

          <div>
            <Button
              onClick={() => {
                this.props.handleCandidateModal(true);
                this.props.handleResponseData(null);
                this.props.handleCandidateResumeModal(false);
              }}
            >
              <FormattedMessage
                id="app.donthaveresumehandy"
                defaultMessage="Don't have resume handy"
              />
            </Button>
          </div>
        </FlexContainer>
      </>
    );
  }
}

const mapStateToProps = ({ auth, librarys, candidate }) => ({
  addingResumeForm: candidate.addingResumeForm,
  librarys: librarys.librarys,
  organizationId: auth.userDetails.organizationId,
  resumeForm: candidate.resumeForm,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      addResumeForm,
      handleCandidateResumeModal,
      handleCandidateModal,
      getLibrarys,
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(ResumeForm);
