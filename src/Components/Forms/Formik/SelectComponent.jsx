import { useId } from "react";
import { get } from "lodash";
import { FlexContainer } from "../../UI/Layout";
import SelectInput from "../../UI/Elements/SelectInput.jsx";
const Option = SelectInput.Option;
export const SelectComponent = ({
  field,
  options = [],
  mode,
  label,
  placeholder,
  isRequired,
  isShadow,
  isColumn,
  defaultValue,

  noLabel,
  width,
  inlineLabel,
  form: { touched, errors, setFieldTouched, setFieldValue },
  ...props
}) => {
  const generatedId = useId();
  const inputId = props.id || `field-${generatedId}`;
  function handleChange(value) {
    console.log(`selected ${value}`);
    setFieldValue(field.name, value);
  }

  function handleBlur() {
    console.log("blur");
   // setFieldTouched(field.name, true);
  }

  function handleFocus() {
    console.log("focus");
  }

  if (isColumn) {
    return (
      <>
        {!noLabel && (
          <label htmlFor={inputId} className="rdm-field-label" style={{ flexBasis: "20%" }}>{label}{isRequired && <span className="rdm-required" aria-hidden="true">*</span>}</label>
        )}
        <SelectInput
          {...field}
          {...props}
          id={inputId}
          width={width}
          isShadow={isShadow}
          onChange={handleChange}
          placeholder={placeholder || "Select"}
          defaultValue={defaultValue}
          isRequired={isRequired}
        >
          {options.map((option, i) => {
            if (typeof option === "string") {
              return (
                <Option key={i} value={option}>
                  {option}
                </Option>
              );
            } else {
              return (
                <Option key={i} value={option.value}>
                  {option.label}
                </Option>
              );
            }
          })}
        </SelectInput>

        {get(touched, field.name) && get(errors, field.name) && (
          <div className=" flex text-[tomato] font-bold !text-lm px-1">{get(errors, field.name)}</div>
        )}
      </>
    );
  }
  if (mode) {
    return (
      <>
        {!noLabel && (
          <label htmlFor={inputId} className="rdm-field-label" style={{ flexBasis: "20%" }}>{label}{isRequired && <span className="rdm-required" aria-hidden="true">*</span>}</label>
        )}
        <SelectInput
          {...field}
          {...props}
          id={inputId}
          width={width}
          isShadow={isShadow}
          onChange={handleChange}
          mode="multiple"
          placeholder={placeholder || "Select"}
          defaultValue={defaultValue}
          isRequired={isRequired}
        >
          {options.map((option, i) => {
            if (typeof option === "string") {
              return (
                <Option key={i} value={option}>
                  {option}
                </Option>
              );
            } else {
              return (
                <Option key={i} value={option.value}>
                  {option.label}
                </Option>
              );
            }
          })}
        </SelectInput>

        {get(touched, field.name) && get(errors, field.name) && (
          <div className=" flex text-[tomato] font-bold !text-lm px-1">{get(errors, field.name)}</div>
        )}
      </>
    );
  }
  return (
    <>
      <FlexContainer>
        <FlexContainer alignItems="center" flexWrap={inlineLabel && "nowrap"}>
          {!noLabel && (
            <label htmlFor={inputId} className="rdm-field-label" style={{ flexBasis: "20%" }}>{label}{isRequired && <span className="rdm-required" aria-hidden="true">*</span>}</label>
          )}
          <SelectInput
            {...field}
            {...props}
            id={inputId}
            width={width}
            isShadow={isShadow}
            onChange={handleChange}
            placeholder={placeholder || "Select"}
            defaultValue={defaultValue}
            isRequired={isRequired}
          >
            {options.map((option, i) => {
              if (typeof option === "string") {
                return (
                  <Option key={i} value={option}>
                    {option}
                  </Option>
                );
              } else {
                return (
                  <Option key={i} value={option.value}>
                    {option.label}
                  </Option>
                );
              }
            })}
          </SelectInput>
        </FlexContainer>
      </FlexContainer>
      {get(touched, field.name) && get(errors, field.name) && (
        <div className=" flex text-[tomato] font-bold !text-lm px-1">{get(errors, field.name)}</div>
      )}
    </>
  );
};
