import { useEffect, useState } from "react";
import {
  FlexContainer,
  MainWrapper,
} from "../../../../../Components/UI/Layout";
import {
  EditorState,
  convertToRaw,
  ContentState,
  convertFromHTML,
} from "draft-js";
import draftToHtml from "draftjs-to-html";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import { Editor } from "react-draft-wysiwyg";
import { getPersonalSignatureByUserId } from "../../../../Auth/AuthAction";
import { Alert, Button, Spin } from "antd";
import { FormattedMessage } from 'react-intl';
import Spacer from "../../../../../Components/UI/Elements/Spacer.jsx";
import { StyledPopconfirm } from "../../../../../Components/UI/Antd";
import { addPersonalSignatureByUserId } from "../../../../Auth/AuthAction";

import { tNow } from "../../../../../Language/useT";
export function PersonalView(props) {
  const [editorState, seteditorState] = useState(EditorState.createEmpty());
  const [edit, setEdit] = useState(false);

  function onEditorStateChange(editorState) {
    seteditorState(editorState);
    setEdit(true);
  }

  useEffect(() => {
    props.getPersonalSignatureByUserId(props.userId);
  }, []);
  useEffect(() => {
    if (props.personalSignatureData?.signature) {


      const { contentBlocks, entityMap } = convertFromHTML(props.personalSignatureData.signature);
      seteditorState(EditorState.createWithContent(ContentState.createFromBlockArray(contentBlocks, entityMap)));
    } else {
      seteditorState(EditorState.createEmpty());
    }
    setEdit(false);
  }, [props.personalSignatureData?.signature]);
  function handleUpdate() {
    const editText = draftToHtml(convertToRaw(editorState.getCurrentContent()));
    props.addPersonalSignatureByUserId({
      signature: editText,
      signatureId: props.personalSignatureData?.signatureId,
      userId: props.userId,
    });
  }

  return (
    <div>
      {props.fetchingPersonalSignature ? <Spin /> : props.fetchingPersonalSignatureError ? (
        <Alert type="error" showIcon message={tNow("Handtekening kon niet worden geladen")} action={<Button onClick={() => props.getPersonalSignatureByUserId(props.userId)}>Opnieuw proberen</Button>} />
      ) : (
          <>
            <MainWrapper>
              {props.addingPersonalSignatureError && <Alert type="error" showIcon message={tNow("Opslaan van de handtekening is niet gelukt")} description={tNow("Je invoer blijft bewaard. Probeer opnieuw.")} style={{marginBottom: 16}} />}
              <Editor
                editorState={editorState}
                readOnly={props.addingPersonalSignature}
                wrapperClassName="demo-wrapper"
                editorClassName="demo-editor"
                editorStyle={{
                  height: 250,
                  overflow: "auto",
                  border: "0.0625em solid #aaa",
                  padding: "0.3125em 0.625em ",
                }}
                onEditorStateChange={onEditorStateChange}
                placeholder={"Type here"}
              />
              <Spacer />
              <FlexContainer justifyContent="flex-end" marginRight="0.625em">
                <StyledPopconfirm
                  title={tNow("Wil je bijwerken?")}
                  okText={tNow("Ja")}
                  cancelText={tNow("Nee")}
                  onConfirm={handleUpdate}
                >
                  <Button
                    type="primary"
                    htmlType="submit"
                    disabled={!edit || props.addingPersonalSignature}
                    loading={props.addingPersonalSignature}
                  >
                    <FormattedMessage id="app.update" defaultMessage="Update" />
                </Button>
                </StyledPopconfirm>
              </FlexContainer>
            </MainWrapper>
          </>
        )}
    </div>
  );
}

const mapStateToProps = ({ voip, email, auth, team }) => ({
  userId: auth.userDetails.userId,
  personalSignatureData: auth.personalSignatureData,
  addingPersonalSignature: auth.addingPersonalSignature,
  fetchingPersonalSignature: auth.fetchingPersonalSignature,
  fetchingPersonalSignatureError: auth.fetchingPersonalSignatureError,
  addingPersonalSignatureError: auth.addingPersonalSignatureError,
});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      getPersonalSignatureByUserId,
      addPersonalSignatureByUserId,
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(PersonalView);
