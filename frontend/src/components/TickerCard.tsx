import React from "react";
import { Card, CardContent, Typography, Chip, Box } from "@mui/material";
import { TrendingUp, TrendingDown } from "@mui/icons-material";
import { TickerInfo } from "../api/market";

interface Props {
  ticker: TickerInfo;
}

export const TickerCard: React.FC<Props> = ({ ticker }) => {
  const isUp = ticker.change_24h >= 0;

  return (
    <Card variant="outlined">
      <CardContent>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            {ticker.symbol}
          </Typography>
          <Chip
            icon={isUp ? <TrendingUp /> : <TrendingDown />}
            label={`${isUp ? "+" : ""}${ticker.change_24h.toFixed(2)}%`}
            color={isUp ? "success" : "error"}
            size="small"
          />
        </Box>
        <Typography variant="h5" sx={{ mt: 1 }}>
          ${ticker.last.toLocaleString()}
        </Typography>
        <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Bid: ${ticker.bid.toLocaleString()}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Ask: ${ticker.ask.toLocaleString()}
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Vol 24h: ${(ticker.volume_24h / 1_000_000).toFixed(2)}M
        </Typography>
      </CardContent>
    </Card>
  );
};
