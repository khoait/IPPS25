import * as React from "react";
import { FluentProvider, makeStyles } from "@fluentui/react-components";
import { TimePicker, TimePickerProps, formatDateToTimeString } from "@fluentui/react-timepicker-compat";
import { Clock16Regular } from "@fluentui/react-icons";

const useStyles = makeStyles({
  root: {
    width: "100%",
  },
});

export interface TimePickerControlProps {
  inputValue: Date | null;
  dateAnchor?: Date | null;
  disabled?: boolean;
  placeholder?: string;
  freeform?: boolean;
  hourCycle12?: boolean;
  increment?: number;
  startHour?: number;
  endHour?: number;
  fluentDesign?: ComponentFramework.FluentDesignState;
  onChange?: (selectedTime: Date | null) => void;
}

export function TimePickerControl({
  inputValue,
  dateAnchor,
  disabled,
  placeholder,
  freeform,
  hourCycle12,
  increment,
  startHour,
  endHour,
  fluentDesign,
  onChange,
}: TimePickerControlProps) {
  const { root } = useStyles();
  const displayValue = inputValue ? formatDateToTimeString(inputValue, { hourCycle: hourCycle12 ? "h12" : "h23" }) : "";

  const handleTimeChange: TimePickerProps["onTimeChange"] = (_ev, data) => {
    onChange?.(data.selectedTime);
  };

  return (
    <FluentProvider className={root} theme={fluentDesign?.tokenTheme}>
      <TimePicker
        className={root}
        appearance="filled-darker"
        clearable
        selectedTime={inputValue ?? null}
        value={displayValue}
        dateAnchor={dateAnchor ?? undefined}
        disabled={disabled}
        placeholder={placeholder}
        increment={increment}
        freeform={freeform ?? false}
        hourCycle={hourCycle12 ? "h12" : "h23"}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        startHour={startHour as any}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        endHour={endHour as any}
        onTimeChange={handleTimeChange}
        //onInput={freeform ? handleOnInput : undefined}
        expandIcon={<Clock16Regular />}
      />
    </FluentProvider>
  );
}
