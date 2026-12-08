import TimePicker from "antd/lib/time-picker";
import styled from "styled-components";

// Dashboard-style time picker; required state is shown on the label.
const StyledTimePicker = styled(TimePicker)`
  &.ant-picker {
    width: 100%;
    min-height: 40px;
    margin: 0 0 12px;
    border-color: #d0d5dd;
    border-radius: 10px;
    box-shadow: none;
  }
  &.ant-picker-focused {
    border-color: #3C56A6;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
  }
`;
export default StyledTimePicker;
