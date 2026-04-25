from pydantic import BaseModel
from typing import Optional


class OHLCV(BaseModel):
    timestamp: int
    open: float
    high: float
    low: float
    close: float
    volume: float


class TickerInfo(BaseModel):
    symbol: str
    last: float
    bid: float
    ask: float
    change_24h: float
    volume_24h: float


class EntrySignal(BaseModel):
    symbol: str
    timeframe: str
    signal: str  # "BUY" | "SELL" | "NEUTRAL"
    strength: float  # 0.0 - 1.0
    price: float
    indicators: dict
    timestamp: int


class AnalysisRequest(BaseModel):
    symbol: str
    timeframe: str = "1h"
    limit: int = 100
    exchange: Optional[str] = None
