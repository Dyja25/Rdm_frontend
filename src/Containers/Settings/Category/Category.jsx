import { Component, Suspense } from "react";
import { bindActionCreators } from "redux";
import { FormattedMessage } from "react-intl";
import { StyledTabs } from "../../../Components/UI/Antd";
import { TabsWrapper } from "../../../Components/UI/Layout";
import { FlexContainer } from "../../../Components/UI/Layout";
import { connect } from "react-redux";
import "antd";
import '@fortawesome/react-fontawesome';
import Sector from "../Sectors/Sectors";
import Designation from "../Designation/Designation";
import Department from "../Department/Department";
import Role from "./Role/Role";
import RoleTalent from "./Role/RoleTalent";
import { tNow } from "../../../Language/useT";
// import IdProof from "../Id Proof/IdProof";
const TabPane = StyledTabs.TabPane;

class Category extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeKey: "1",
      value: 1,
    };
  }

  onChange = (e) => {
    this.setState({
      value: e.target.value,
    });
  };

  handleTabChange = (key) => this.setState({ activeKey: key });
  render() {
    return (
      <>

        <FlexContainer flexWrap="nowrap">
        <div style= {{width:"100%"}}>
          <TabsWrapper className="rdm-settings-tabs">
            <StyledTabs defaultActiveKey="0" onChange={this.handleTabChange}>
              <TabPane
                tab={
                  <>

                    <span>
                    {/* <Icon type="file"/> */}
                    Sector
                      </span>
                  </>
                }
                key="0"
              >
                <Suspense>
                <Sector />
                </Suspense>
              </TabPane>
              {/* <TabPane
                tab={
                  <>
                    <i class="fas fa-vector-square"></i>
                    <span style={{ marginLeft: "0.25em" }}>{tNow("Documenten")}</span>
                  </>
                }
                key="1"
              >
                <Suspense>

                  <Documents/>
                </Suspense>
              </TabPane> */}

              {/* <TabPane
                tab={
                  <>
                    <i class="fa fa-graduation-cap"></i>
                    <span style={{ marginLeft: "0.25em" }}>{tNow("Opleiding")}</span>
                  </>
                }
                key="2"
              >
                <Suspense>
                  <Education />
                </Suspense>
              </TabPane> */}

              {/* <TabPane
                tab={
                  <>

                    <span
                    // style={{ marginLeft: "0.25em" }}
                    >
                    <Icon type="database" style={{ color: "black" }}/>{tNow("Declaratie")}
                     </span>
                  </>
                }
                key="3"
              >
                <Suspense>
                  <Expense />
                </Suspense>
              </TabPane> */}

              <TabPane
                tab={
                  <>
                   <i className="fas fa-building"></i>
                    <span style={{ marginLeft: "0.25em" }}>
                      {/* Department */}
                  <FormattedMessage
                            id="app.department"
                            defaultMessage="Department"
                          />
                    </span>
                  </>
                }
                key="4"
              >
                <Suspense>
                  <Department />
                </Suspense>
              </TabPane>

              <TabPane
                tab={
                  <>
                  {/* <FontAwesomeIcon icon={solid('user-tie')} /> */}

                    <span style={{ marginLeft: "0.25em" }}>
                      {/* Role (Internal) */}
                      <FormattedMessage
                            id="app.roleInternal"
                            defaultMessage=" Role (Internal)"
                          />
                      </span>
                  </>
                }
                key="5"
              >
                <Suspense>
                  <Role />
                </Suspense>
              </TabPane>
              <TabPane
                tab={
                  <>
                  {/* <FontAwesomeIcon icon={solid('user-tie')} /> */}

                    <span style={{ marginLeft: "0.25em" }}>
                      {/* Role (Talent) */}
                       <FormattedMessage
                            id="app.roleTalent"
                            defaultMessage=" Role (Talent)"
                          />
                      </span>
                  </>
                }
                key="6"
              >
                <Suspense>
                  <RoleTalent />
                </Suspense>
              </TabPane>

              <TabPane
                tab={
                  <>
                    <i className="fab fa-artstation"></i>
                    <span style={{ marginLeft: "0.25em" }}>
                      {/* Designation */}
                      <FormattedMessage
                            id="app.designation"
                            defaultMessage="Designation"
                          />
                      </span>
                  </>
                }
                key="7"
              >
                <Suspense>
                  <Designation />
                </Suspense>
              </TabPane>

              {/* <TabPane
                tab={
                  <>
                    <FontAwesomeIcon icon={solid('id-card-clip')} />
                    <span style={{ marginLeft: "0.25em" }}>{tNow("Identiteitsbewijs")}</span>
                  </>
                }
                key="7"
              >
                <Suspense>
                  <IdProof />
                </Suspense>
              </TabPane>
               */}

              {/* <TabPane
                tab={
                  <>
                  <i class="fas fa-tasks"></i>
                    <span style={{ marginLeft: "0.25em" }}>{tNow("Functie")}</span>
                  </>
                }
                key="8"
              >
                <Suspense>
                  <Function />
                </Suspense>
              </TabPane> */}

            </StyledTabs>
          </TabsWrapper>
          </div>
          {/* <MainWrapper>
            <FlexContainer
              style={{
                border: "0.06em solid #eee",
                width: "100%",
                padding: "1.6rem",
                // marginRight: 70,
              }}
            >
              <p className="rdm-help-note">
                Beheer hier de waarden van deze lijst. Ze verschijnen als keuzes in formulieren
                binnen de organisatie. Een waarde die al in gebruik is, kan mogelijk niet worden verwijderd.
              </p>
            </FlexContainer>
          </MainWrapper> */}
        </FlexContainer>
      </>
    );
  }
}
const mapStateToProps = (_unused) => ({});
const mapDispatchToProps = (dispatch) => bindActionCreators({}, dispatch);

export default connect(mapStateToProps, mapDispatchToProps)(Category);
