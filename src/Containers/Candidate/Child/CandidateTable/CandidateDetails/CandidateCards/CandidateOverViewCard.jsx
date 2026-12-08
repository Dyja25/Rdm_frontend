import { Component, lazy } from "react";
import ViewEditCard from "../../../../../../Components/UI/Elements/ViewEditCard.jsx";
const CandidateOverView = lazy(()=>import("./CandidateOverView.jsx"));

class CandidateOverViewCard extends Component {
  render() {
    const { candidate } = this.props;
    return (
      <div>
        <ViewEditCard>
          {({ viewType }, toggleViewType) =>
            viewType === "view" ? (
              <CandidateOverView candidate={candidate} />
            ) : null
          }
        </ViewEditCard>
      </div>
    );
  }
}

export default CandidateOverViewCard;
