import { Component } from 'react';
import { ActionHeader } from '../../../Components/Utils';
import PlannerActionLeft from "./PlannerActionLeft.jsx";
import PlannerActionRight from './PlannerActionRight.jsx';
class PlannerHeader extends Component {
    render() {
        const { viewType, setPlannerViewType, showFullDay, onToggleHours } = this.props;
        return (
            <div className="rdm-planner-controls">
                <ActionHeader
                    leftComponent={<PlannerActionLeft
                        viewType={viewType}
                        setPlannerViewType={setPlannerViewType}
                    />}
                    rightComponent={<PlannerActionRight
                        showFullDay={showFullDay}
                        onToggleHours={onToggleHours}
                    />}
                />
            </div>
        )
    }
}

export default PlannerHeader;