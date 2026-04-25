import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  LinearProgress,
  Divider,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { EntrySignal } from "../api/market";

interface Props {
  signal: EntrySignal;
}

const SIGNAL_CHIP_COLOR: Record<string, "success" | "error" | "default"> = {
  BUY: "success",
  SELL: "error",
  NEUTRAL: "default",
};

const SIGNAL_PROGRESS_COLOR: Record<string, "success" | "error" | "inherit"> = {
  BUY: "success",
  SELL: "error",
  NEUTRAL: "inherit",
};

export const SignalCard: React.FC<Props> = ({ signal }) => {
  const indicators = signal.indicators as {
    rsi?: number;
    macd?: number;
    macd_signal?: number;
    bb_upper?: number;
    bb_lower?: number;
    ema_20?: number;
    ema_50?: number;
    signals?: string[];
  };

  return (
    <Card variant="outlined">
      <CardContent>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              {signal.symbol}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {signal.timeframe} · ${signal.price.toLocaleString()}
            </Typography>
          </Box>
          <Chip
            label={signal.signal}
            color={SIGNAL_CHIP_COLOR[signal.signal]}
            size="medium"
          />
        </Box>

        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Signal Strength
          </Typography>
          <LinearProgress
            variant="determinate"
            value={signal.strength * 100}
            color={SIGNAL_PROGRESS_COLOR[signal.signal]}
          />
          <Typography variant="body2" sx={{ mt: 0.5 }}>
            {(signal.strength * 100).toFixed(0)}%
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle2" gutterBottom>
          Indicators
        </Typography>
        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>
          {indicators.rsi !== undefined && (
            <Typography variant="body2">RSI: {indicators.rsi}</Typography>
          )}
          {indicators.macd !== undefined && (
            <Typography variant="body2">MACD: {indicators.macd}</Typography>
          )}
          {indicators.ema_20 !== undefined && (
            <Typography variant="body2">EMA20: {indicators.ema_20}</Typography>
          )}
          {indicators.ema_50 !== undefined && (
            <Typography variant="body2">EMA50: {indicators.ema_50}</Typography>
          )}
          {indicators.bb_upper !== undefined && (
            <Typography variant="body2">BB Upper: {indicators.bb_upper}</Typography>
          )}
          {indicators.bb_lower !== undefined && (
            <Typography variant="body2">BB Lower: {indicators.bb_lower}</Typography>
          )}
        </Box>

        {indicators.signals && indicators.signals.length > 0 && (
          <>
            <Divider sx={{ my: 2 }} />
            <Typography variant="subtitle2" gutterBottom>
              Triggered Conditions
            </Typography>
            <List dense disablePadding>
              {indicators.signals.map((s, i) => (
                <ListItem key={i} disableGutters>
                  <ListItemText
                    primary={s}
                    slotProps={{ primary: { variant: "body2" } }}
                  />
                </ListItem>
              ))}
            </List>
          </>
        )}
      </CardContent>
    </Card>
  );
};
