import React, {useState} from "react";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Timeframes } from "../dropdown/timeframes";

export const Analysis: React.FC = () => {
    const [timeframe, setTimeframe] = useState<string>('');
    const onAnalize = () => {
        
    }
    
    return (
        <div className="analysis-page">
            <Typography 
                variant="h4"
            >
                Anna Crypto Bot
            </Typography>
            <Timeframes
                onChange={setTimeframe}
            />
            <Button variant="contained" onClick={onAnalize}>Analize</Button>
        </div>
    );
};
