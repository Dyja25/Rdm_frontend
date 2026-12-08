import PageHeader from "../../Components/UI/Patterns/PageHeader";
import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import RequirementHeader from "./RequirementHeader.jsx";
// import RequirementTab from "./RequirementTab/RequirementTab";
import AllRequirementTable from "./AllRequirementTable.jsx"

import {
    getRecruitByOpportunityId,
  } from "../Opportunity/OpportunityAction";

  import { setRequirementViewType } from "./RequirementAction";
class Requirement extends Component  {
    state = { currentData: undefined,responseData:null,text:undefined,currentSkillData: "" };
    handleClear = () => {
        this.setState({ currentData: undefined });
        this.props.getRecruitByOpportunityId(this.props.opportunityId);
      };
      setCurrentData = (value) => {
        this.setState({ currentData: value });
        console.log(value)
      };
   handleChange = (e) => {
    this.setState({ currentData: e.target.value })
  };
      render() {
        const {
            viewType,
            setRequirementViewType,
          } = this.props;
    return (
        <section className="rdm-legacy-module-page rdm-requirement-page">
        <PageHeader title={'Requirements'} subtitle={'Bekijk aanvragen, voortgang en gekoppelde kandidaten.'} />
        <div className="rdm-module-toolbar">
        <RequirementHeader
        viewType={viewType}
        setRequirementViewType={setRequirementViewType}
        handleClear={this.handleClear}
        handleChange={this.handleChange}
        currentData={this.state.currentData}
        text={this.state.text}
        setCurrentData={this.setCurrentData}
        />
        </div>
       <AllRequirementTable/>
        </section>
    ); 
 }
}
const mapStateToProps = ({ requirement,opportunity }) => ({
  viewType:requirement.viewType,
  opportunityId: opportunity.opportunity.opportunityId,
   
  });
  
  const mapDispatchToProps = (dispatch) =>
    bindActionCreators(
      {
        getRecruitByOpportunityId,
        setRequirementViewType,
      },
      dispatch
    );
  export default connect(mapStateToProps, mapDispatchToProps)(Requirement);
