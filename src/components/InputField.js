import React from "react";
import {
  TextField,
  FormControl,
  FormLabel,
  Select,
  MenuItem,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox
} from "@mui/material";

const InputField = ({ type, label, value, onChange, options }) => {
  return (
    <FormControl fullWidth margin="normal">
      <FormLabel>{label}</FormLabel>

      {type === "text" || type === "number" ? (
        <TextField type={type} value={value} onChange={onChange} variant="outlined" />
      ) : type === "dropdown" ? (
        <Select value={value} onChange={onChange} variant="outlined">
          {options.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </Select>
      ) : type === "radio" ? (
        <RadioGroup value={value} onChange={onChange} row>
          {options.map((option) => (
            <FormControlLabel key={option} value={option} control={<Radio />} label={option} />
          ))}
        </RadioGroup>
      ) : type === "checkbox" ? (
        <FormControlLabel
          control={<Checkbox checked={value} onChange={onChange} />}
          label={label}
        />
      ) : null}
    </FormControl>
  );
};

export default InputField;
