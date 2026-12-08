import { useId } from "react";
import { get } from "lodash";
import dayjs from "dayjs";
import { StyledTimePicker } from "../../UI/Antd";
import { FlexContainer } from "../../UI/Layout";
export const TimePicker = ({
  value,
  field,
  label,
  noLabel,
  isColumn,
  inlineLabel,
  isRequired,

  form: { setFieldValue, setFieldTouched, touched, errors },
  ...props
}) => {
  const generatedId = useId();
  const inputId = props.id || `time-${generatedId}`;
  const errorId = `${inputId}-error`;
  const error = get(touched, field.name) && get(errors, field.name);
  const handleChange = (time) => {
    setFieldValue(field.name, time && dayjs(time).isValid() ? dayjs(time) : null);
  };
  const handleKeyDown = (event) => {
    if (event.key === "Enter") event.stopPropagation();
    props.onKeyDown?.(event);
  };

  if (isColumn) {
    return (
      <>
        {!noLabel && (
          <label htmlFor={inputId} className="rdm-field-label" style={{ flexBasis: "20%" }}>{label}{isRequired && <span aria-hidden="true"> *</span>}</label>
        )}
        <StyledTimePicker
          allowClear={false}
          {...field}
          {...props}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          aria-required={isRequired || undefined}
          format="HH:mm"
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          value={value}
          onBlur={() => setFieldTouched(field.name, true)}
        />

        {get(touched, field.name) && get(errors, field.name) && (
          <div id={errorId} role="alert" className=" flex text-[tomato] font-bold !text-lm px-1">{get(errors, field.name)}</div>
        )}
      </>
    );
  }
  return (
    <>
      <FlexContainer>
        <FlexContainer alignItems="center" flexWrap={inlineLabel && "nowrap"}>
          {!noLabel && (
            <label htmlFor={inputId} className="rdm-field-label" style={{ flexBasis: "20%" }}>{label}{isRequired && <span aria-hidden="true"> *</span>}</label>
          )}
          <StyledTimePicker
            allowClear={false}
            {...field}
            {...props}
            id={inputId}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            aria-required={isRequired || undefined}
            format="HH:mm"
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            value={value}
            onBlur={() => setFieldTouched(field.name, true)}
          />
        </FlexContainer>
      </FlexContainer>
      {get(touched, field.name) && get(errors, field.name) && (
        <div id={errorId} role="alert" className=" flex text-[tomato] font-bold !text-lm px-1">{get(errors, field.name)}</div>
      )}
    </>
  );
};
