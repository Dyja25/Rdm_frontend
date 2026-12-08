import PageHeader from "../../../Components/UI/Patterns/PageHeader";
import { Suspense, useState } from "react";
import { bindActionCreators } from "redux";
import { FormattedMessage } from "react-intl";
import { StyledTabs } from "../../../Components/UI/Antd";
import "../../../Components/UI/Layout";
import { FlexContainer } from "../../../Components/UI/Layout";
import { connect } from "react-redux";
import "antd";
import '@fortawesome/react-fontawesome';
import CategoryActivity from "./CategoryActivity";
import Category from "./Category";
import CategoryActionLeft from "./CategoryActionLeft";
import CategoryActionRight from "./CategoryActionRight";
import OthersTab from "./OthersTab";
import { tNow } from "../../../Language/useT";
const TabPane = StyledTabs.TabPane;

function CategoryTab (props) {

        const name = [

          {
            // rulesName: "Sector/Skills",
             rulesName:  <FormattedMessage
                            id="app.sector/Skills"
                            defaultMessage="Sector/Skills"
                          />,
            ruleId: "1",
            component:<Category/>,
          },
            {
              // rulesName: "Activity",
             rulesName:  <FormattedMessage
                            id="app.activity"
                            defaultMessage="Activity"
                          />,
              ruleId: "2",
              component:   <CategoryActivity/>,
            },
            {
              // rulesName: "Others",
                rulesName:  <FormattedMessage
                            id="app.others"
                            defaultMessage="Others"
                          />,
              ruleId: "3",
              component: <OthersTab />,
            },

          ];
          const [rules, setRules] = useState(name);
          const [currentRulesOpen, setCurrentRulesOpen] = useState(name[0]);    
          const handleRuleClick = (item) => {
            setCurrentRulesOpen(item);  
          };
        return (
          <section className="rdm-admin-page rdm-category-refresh">
          <PageHeader title={tNow("Categorieën en stamgegevens")} subtitle={tNow("Beheer de keuzelijsten voor medewerkers, vacatures en talent, zoals afdelingen, functies en sectoren.")} />
          <FlexContainer className="rdm-split-settings">
            <Suspense fallback={"Loading..."}>
              <FlexContainer className="rdm-split-settings-grid" flexWrap="no-wrap" style={{ width: "100%" }}>
                <div className="rdm-split-settings-nav">
                  <CategoryActionLeft
                    handleRuleClick={handleRuleClick}
                    rules={rules}
                    currentRulesOpen={currentRulesOpen}
                  />
                </div>
                <div className="rdm-split-settings-content">
                  <CategoryActionRight current={currentRulesOpen} />
                </div>
              </FlexContainer>
            </Suspense>
          </FlexContainer>
        </section>
      );
    }
    const mapStateToProps = ({ settings, auth }) => ({
      recruitmentDetailsId:
        auth.userDetails && auth.userDetails.recruitmentDetailsId,
        organizationId: auth.userDetails && auth.userDetails.organizationId,
      advanceRecruitInd:
        auth.userDetails &&
        auth.userDetails.metaData &&
        auth.userDetails.metaData.advanceRecruitInd,
    });
    const mapDispatchToProps = (dispatch) =>
      bindActionCreators(
        {  
        },
        dispatch
      );
export default connect(mapStateToProps, mapDispatchToProps)(CategoryTab);
