import { api } from "./client";

export interface OHLCV {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface TickerInfo {
  symbol: string;
  last: number;
  bid: number;
  ask: number;
  change_24h: number;
  volume_24h: number;
}

export interface EntrySignal {
  symbol: string;
  timeframe: string;
  signal: "BUY" | "SELL" | "NEUTRAL";
  strength: number;
  price: number;
  indicators: Record<string, unknown>;
  timestamp: number;
}

export const fetchMarkets = () =>
  api.get<string[]>("/markets").then((r) => r.data);

export const fetchTicker = (symbol: string) =>
  api.get<TickerInfo>(`/ticker/${symbol}`).then((r) => r.data);

export const analyzeSymbol = (
  symbol: string,
  timeframe: string = "1h",
  limit: number = 100
) =>
  api
    .post<EntrySignal>("/analyze", { symbol, timeframe, limit })
    .then((r) => r.data);
