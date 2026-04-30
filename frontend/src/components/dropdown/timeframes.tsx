import React, { useState } from "react";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import { TIMEFRAME } from "../../constants/constants";

interface TimeframesProps {
  value?: string;
  onChange?: (value: string) => void;
}

export const Timeframes: React.FC<TimeframesProps> = ({ value, onChange }) => {
  const [selected, setSelected] = useState(value ?? TIMEFRAME[4].value);

  const handleChange = (e: SelectChangeEvent) => {
    setSelected(e.target.value);
    onChange?.(e.target.value);
  };

  return (
    <FormControl size="small">
      <InputLabel>Timeframe</InputLabel>
      <Select value={selected} label="Timeframe" onChange={handleChange}>
        {TIMEFRAME.map((tf) => (
          <MenuItem key={tf.value} value={tf.value}>
            {tf.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};
