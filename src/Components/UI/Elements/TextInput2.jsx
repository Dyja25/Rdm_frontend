import styled from "styled-components";

// Shared text input, aligned with the dashboard form controls. Required fields are
// marked on the label (see InputComponent), not with a coloured border.
const TextInput2 = styled.input.attrs({
  type: "text",
  size: props => (props.small ? 4 : undefined)
})`
  display: block;
  width: ${props => props.width || "100%"};
  height: ${props => props.height || "40px"};
  margin: 0 0 12px 0;
  padding: 0 12px;
  border: 1px solid #d0d5dd;
  border-radius: 10px;
  background-color: #fff;
  color: #101828;
  font-family: inherit;
  font-size: 14px;
  outline: none;
  box-shadow: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    border-color: #98a2b3;
  }
  &:focus {
    border-color: #3C56A6;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
  }
  &:disabled {
    background-color: #f2f4f7;
    color: #667085;
    cursor: not-allowed;
  }
  &[aria-invalid="true"] {
    border-color: #f04438;
  }
  ::placeholder {
    color: #98a2b3;
  }
  @media only screen and (max-width: 600px) {
    width: 100%;
  }
`;
export default TextInput2;
