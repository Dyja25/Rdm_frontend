import { get } from "lodash";
import { useId } from 'react';
import { StyledDatePicker } from "../../UI/Antd";
import { FlexContainer } from "../../UI/Layout";
import dayjs from "dayjs";
export const DatePicker = ({
  value,
  defaultValue,
  field,
  label,
  isRequired,
  width,
  height,
  disabledDate,
  isColumn,
  noLabel,
  inlineLabel,
  form: { setFieldValue, setFieldTouched, touched, errors },
  ...props
}) => {
  const generatedId = useId();
  const inputId = props.id || `field-${generatedId}`;

  if (isColumn) {
    return (
      <>
        {!noLabel && (
          <label htmlFor={inputId} className="rdm-field-label" style={{ flexBasis: "20%" }}>{label}{isRequired && <span className="rdm-required" aria-hidden="true">*</span>}</label>
        )}
        <StyledDatePicker
          allowClear={false}
          {...field}
          {...props}
          id={inputId}
          width={width}
          disabledDate={disabledDate}
          isRequired={isRequired}
          onChange={(date, dateString) =>
            setFieldValue(field.name, dayjs(dateString))
          }
          defaultValue={defaultValue}
          value={value}

          onBlur={() => setFieldTouched(field.name, false)}
        />

        {get(touched, field.name) && get(errors, field.name) && (
          <div className=" flex text-[tomato]  !text-lm px-1 mt-1" >
            {get(errors, field.name)}
          </div>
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
          <StyledDatePicker
            allowClear={false}
            {...field}
            {...props}
            id={inputId}
            width={width}
            isRequired={isRequired}
            defaultValue={defaultValue}
            disabledDate={disabledDate}
            onChange={(date, dateString) =>
              setFieldValue(field.name, dayjs(dateString))
            }
            value={value}

            onBlur={() => setFieldTouched(field.name, true)}
          />
        </FlexContainer>
      </FlexContainer>

      {get(touched, field.name) && get(errors, field.name) && (
        <div className=" flex text-[tomato] font-bold !text-lm px-1">{get(errors, field.name)}</div>
      )}
    </>
  );
};
