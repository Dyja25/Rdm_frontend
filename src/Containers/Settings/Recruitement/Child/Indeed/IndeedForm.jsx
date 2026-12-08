import "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { Button } from "antd";
import { Formik, Form, Field } from "formik";
import "../../../../../Components/Forms/Formik/SelectComponent";
import { FlexContainer } from "../../../../../Components/UI/Layout";
import "../../../../../Components/UI/Elements/StyledLabel.jsx";
import "../../../../../Components/UI/Elements/Spacer.jsx";
import { InputComponent } from "../../../../../Components/Forms/Formik/InputComponent";
import { Input } from "antd";
import { FormattedMessage } from "react-intl";
import { tNow } from "../../../../../Language/useT";
const { Search } = Input;

function IndeedForm(props) {
  return (
    <>
      <Formik
        initialValues={{
          type: undefined,
        }}
        onSubmit={(values) => {}}
      >
        {({ values }) => (
          <Form className="form-background">
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div
                style={{
                  height: "100%",
                  width: "45%",
                }}
              >
                    <Search style={{width:"50%"}}

          placeholder={tNow("Zoeken…")}
        //   onSearch={(value) => {
        //     props.inputCandidateDataSearch(value);
        //     props.setCurrentData(value);
        //   }}
        //   defaultValue={props.currentData}
          allowClear={false}
          enterButton
        />
                <Field
                  // label={tNow("Gebruikersnaam")}
                  label={<FormattedMessage id="app.username" defaultMessage="User Name" />}
                  name="userName"
                  type="email"
                  //   placeholder={tNow("E-mail")}
                  // value={values.userName}
                  component={InputComponent}
                />

                <Field
                  label={tNow("E-mail")}
                  name="email"
                  type="email"
                  //   placeholder={tNow("E-mail")}
                  // value={values.userName}
                  component={InputComponent}
                />

                <Field
                  // label={tNow("E-mail verifiëren")}
                  label={<FormattedMessage id="app.verifyemail" defaultMessage="Verify Email"/>}
                  name="verifyemail"
                  type="email"
                  //   placeholder={tNow("E-mail")}
                  // value={values.userName}
                  component={InputComponent}
                />
              </div>

            </div>
            <FlexContainer justifyContent="flex-end">
            <Button
                      type="primary"
                      htmlType="submit"
                    //   Loading={isSubmitting}
                      className="mr-gap"
                      style={{ width: "7%", height: "2.5em" }}
                      // onClick={() => this.props.login('prabeen.strange@gmail.com', 'chicharito14')}
                    >
                      {/* Sign In */}
                      <FormattedMessage id="app.signIn" defaultMessage="Sign In"/>
                    </Button>
                    </FlexContainer>
          </Form>
        )}
      </Formik>
    </>
  );
}
const mapStateToProps = ({ rule, auth }) => ({});

const mapDispatchToProps = (dispatch) => bindActionCreators({}, dispatch);

export default connect(mapStateToProps, mapDispatchToProps)(IndeedForm);
