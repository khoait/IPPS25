import * as React from "react";
import { FluentProvider, IdPrefixProvider, makeStyles, Theme, webLightTheme } from "@fluentui/react-components";
import { TimePicker, TimePickerProps, formatDateToTimeString } from "@fluentui/react-timepicker-compat";
import { Clock16Regular } from "@fluentui/react-icons";
import { useState } from "react";

const useStyles = makeStyles({
  root: {
    width: "100% !important",
    minWidth: "0px",
  },
  popup: {
    position: "absolute",
    zIndex: 1000000,
    left: 0,
    top: 0,
  },
});

export interface TimePickerControlProps {
  inputValue: Date | null;
  dateAnchor?: Date | null;
  placeholder?: string;
  fluentDesign?: ComponentFramework.FluentDesignState;
  onChange?: (selectedTime: Date | null) => void;
}

export function TimePickerControl({
  inputValue,
  dateAnchor,
  placeholder,
  fluentDesign,
  onChange,
}: TimePickerControlProps) {
  const { root, popup } = useStyles();
  const [popupRef, setPopupRef] = useState<HTMLDivElement | null>(null);

  const displayValue = inputValue ? formatDateToTimeString(inputValue, { hourCycle: "h23" }) : "";

  const handleTimeChange: TimePickerProps["onTimeChange"] = (_ev, data) => {
    onChange?.(data.selectedTime);
  };

  return (
    <IdPrefixProvider value="IPPSPCF-TimePickerVirtual">
      <FluentProvider className={root} theme={(fluentDesign?.tokenTheme as Theme | undefined) ?? webLightTheme}>
        {popupRef && (
          <TimePicker
            className={root}
            style={{ width: "100%", minWidth: "0px" }}
            appearance="filled-darker"
            clearable
            selectedTime={inputValue ?? null}
            value={displayValue}
            dateAnchor={dateAnchor ?? undefined}
            placeholder={placeholder}
            onTimeChange={handleTimeChange}
            expandIcon={<Clock16Regular />}
            mountNode={popupRef}
          />
        )}
        <div ref={setPopupRef} className={popup} />
      </FluentProvider>
    </IdPrefixProvider>
  );
}
