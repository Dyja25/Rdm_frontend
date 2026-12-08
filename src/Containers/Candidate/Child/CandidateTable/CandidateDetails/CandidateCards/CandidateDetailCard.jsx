import { Component, lazy } from "react";
import ViewEditCard from "../../../../../../Components/UI/Elements/ViewEditCard.jsx";
const CandidateDetailView = lazy(()=>import("./CandidateDetailView.jsx"));

class CandidateDetailCard extends Component {
  render() {
    const { candidate } = this.props;
    return (
      <div>
        <ViewEditCard>
          {({ viewType }, toggleViewType) =>
            viewType === "view" ? (
              <CandidateDetailView
                candidate={candidate}
                toggleViewType={toggleViewType}
              />
            ) : null
          }
        </ViewEditCard>
      </div>
    );
  }
}

export default CandidateDetailCard;
