import { useId } from "react";
import { get } from "lodash";
import StyledTextarea from "../../UI/Elements/StyledTextarea.jsx";
export const TextareaComponent = ({
  field,
  form,
  noLabel,
  inlineLabel,
  label,
  labelWidth,
  form: { touched, errors, validateOnChange },
  ...props
}) => {
  const generatedId = useId();
  const inputId = props.id || `field-${generatedId}`;
  const invalid = Boolean(get(touched, field.name) && get(errors, field.name));
  return (
    <div>
      {!noLabel && (
        <label htmlFor={inputId} className="rdm-field-label" style={{ flexBasis: labelWidth || "20%" }}>
          {label}
        </label>
      )}
      <StyledTextarea {...field} {...props} id={inputId} aria-invalid={invalid} aria-describedby={invalid ? `${inputId}-error` : undefined} validateOnChange={false} />
      {get(touched, field.name) && get(errors, field.name) && (
        <div id={`${inputId}-error`} className=" flex text-[tomato] font-bold !text-lm px-1">{get(errors, field.name)}</div>
      )}
    </div>
  );
};
