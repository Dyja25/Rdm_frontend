import "react";
import { StyledSelect } from "../../../../../../Components/UI/Antd";

const Option = StyledSelect.Option;

function RecruitmentFilter(props) {
  const skillList = Array.isArray(props.SkillList) ? props.SkillList : [];

  function handleChange(value) {
    props.handleSkillsetChoose(value);
  }

  return (
    <div>
      <StyledSelect
        defaultValue={props.skillName}
        disabled={props.candidatetList}
        showSearch
        style={{ width: 120 }}
        placeholder="Filter Category"
        onChange={handleChange}
        allowClear
      >
        {skillList.map((item, index) => (
          <Option key={`${item}-${index}`} value={item}>
            {item}
          </Option>
        ))}
      </StyledSelect>
    </div>
  );
}

export default RecruitmentFilter;