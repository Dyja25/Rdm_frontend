import { useId } from "react";
import { get } from "lodash";
import TextInput from "../../UI/Elements/TextInput.jsx";
import ValidationError from "../../UI/Elements/ValidationError";
import StyledLabel from "../../UI/Elements/StyledLabel.jsx";
import { FlexContainer } from "../../UI/Layout";
// const Option = SelectInput.Option;
export const InputComponent = ({
  field,
  form,
  label,
  layout,
  Left,
  isColumn,
  labelWidth,
  isRequired,
  isShadow,
  isDisabled,
  form: { touched, errors, validateOnChange },
  noLabel,
  inlineLabel,
  ...props
}) => {
  const generatedId = useId();
  const inputId = props.id || `field-${generatedId}`;
  const invalid = Boolean(get(touched, field.name) && get(errors, field.name));
  if (isColumn) {
    return (
      <>
        {!noLabel && (
          <StyledLabel htmlFor={inputId} className="rdm-field-label" style={{ flexBasis: labelWidth || "20%" }}>
            {label}{isRequired && <span className="rdm-required" aria-hidden="true">*</span>}
          </StyledLabel>
        )}
        <TextInput
          layout={"vertical"}
          {...field}
          {...props}
          id={inputId}
          disabled={isDisabled || props.disabled}
          aria-invalid={invalid}
          aria-describedby={invalid ? `${inputId}-error` : undefined}
          Left={Left}
          validateOnChange={false}
          isRequired={isRequired}
          isShadow={isShadow}
          isDisabled={isDisabled}
        />

        {get(touched, field.name) && get(errors, field.name) && (
          <ValidationError id={`${inputId}-error`}>{get(errors, field.name)}</ValidationError>
        )}
      </>
    );
  }
  return (
    <>
      <FlexContainer>
        <FlexContainer alignItems="center" flexWrap={inlineLabel && "nowrap"}>
          {!noLabel && (
            <StyledLabel htmlFor={inputId} className="rdm-field-label" style={{ flexBasis: labelWidth || "20%" }}>
              {label}{isRequired && <span className="rdm-required" aria-hidden="true">*</span>}
            </StyledLabel>
          )}

          <TextInput
              layout={"vertical"}
            {...field}
            {...props}
            id={inputId}
            disabled={isDisabled || props.disabled}
            aria-invalid={invalid}
            aria-describedby={invalid ? `${inputId}-error` : undefined}
            Left={Left}
            isShadow={isShadow}
            validateOnChange={false}
            isRequired={isRequired}
            isDisabled={isDisabled}
          />
        </FlexContainer>
      </FlexContainer>
      {get(touched, field.name) && get(errors, field.name) && (
        <ValidationError id={`${inputId}-error`}>{get(errors, field.name)}</ValidationError>
      )}
    </>
  );
};
