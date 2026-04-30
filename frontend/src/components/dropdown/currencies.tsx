import React, {useState} from "react";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import { CURRENCY } from "../../constants/constants";

interface CurrenciesDropdownProps {
    value?: string;
    onChange?: (value: string) => void;
}  

export const CurrenciesDropdown: React.FC<CurrenciesDropdownProps> = ({value, onChange}) => {
    const [currency, setCurrency] = useState(value || CURRENCY[0].value);

    const handleChange = (e: SelectChangeEvent) => {
        setCurrency(e.target.value);
        onChange?.(e.target.value);
    };

    return (
        <FormControl size="small">
            <InputLabel>Currency</InputLabel>
            <Select value={currency} label="Currency" onChange={handleChange}>
                {CURRENCY.map((cur) => (
                    <MenuItem key={cur.value} value={cur.value}>
                        {cur.label}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
}