import Select from "antd/lib/select";
import styled from "styled-components";

// Dashboard-style select; required state is shown on the label.
const StyledSelect = styled(Select)`
  width: 100%;
  margin-bottom: 12px;
  &.ant-select .ant-select-selector {
    min-height: 40px;
    border-color: #d0d5dd !important;
    border-radius: 10px !important;
    box-shadow: none !important;
    align-items: center;
  }
  &.ant-select-focused .ant-select-selector {
    border-color: #3C56A6 !important;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12) !important;
  }
`;
export default StyledSelect;
