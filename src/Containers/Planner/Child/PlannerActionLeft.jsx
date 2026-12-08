import "react";
import { FlexContainer } from "../../../Components/UI/Layout";
import PlannerShareForm from "./PlannerShareForm";

// The former view-switch icon only re-selected the calendar view that is already
// active (no other view is reachable), so it was removed as a no-op control.
const PlannerActionLeft = (props) => {
  return (
    <FlexContainer alignItems="center">
      {props.viewType === "dashboard" && <PlannerShareForm />}
    </FlexContainer>
  );
};

export default PlannerActionLeft;
