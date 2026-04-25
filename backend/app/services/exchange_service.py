import ccxt.async_support as ccxt
from typing import Optional
from app.core.config import settings
from app.models.market import OHLCV, TickerInfo


class ExchangeService:
    def __init__(self):
        self._exchange: Optional[ccxt.Exchange] = None

    async def get_exchange(self) -> ccxt.Exchange:
        if self._exchange is None:
            exchange_class = getattr(ccxt, settings.exchange_name)
            self._exchange = exchange_class({
                "apiKey": settings.exchange_api_key,
                "secret": settings.exchange_secret,
                "sandbox": settings.exchange_sandbox,
                "enableRateLimit": True,
            })
        return self._exchange

    async def fetch_ohlcv(
        self, symbol: str, timeframe: str = "1h", limit: int = 100
    ) -> list[OHLCV]:
        exchange = await self.get_exchange()
        raw = await exchange.fetch_ohlcv(symbol, timeframe, limit=limit)
        return [
            OHLCV(
                timestamp=int(c[0]),
                open=float(c[1]),
                high=float(c[2]),
                low=float(c[3]),
                close=float(c[4]),
                volume=float(c[5]),
            )
            for c in raw
        ]

    async def fetch_ticker(self, symbol: str) -> TickerInfo:
        exchange = await self.get_exchange()
        t = await exchange.fetch_ticker(symbol)
        return TickerInfo(
            symbol=symbol,
            last=float(t["last"] or 0),
            bid=float(t["bid"] or 0),
            ask=float(t["ask"] or 0),
            change_24h=float(t.get("percentage") or 0),
            volume_24h=float(t.get("quoteVolume") or 0),
        )

    async def fetch_markets(self) -> list[str]:
        exchange = await self.get_exchange()
        markets = await exchange.load_markets()
        return sorted([s for s in markets.keys() if "/USDT" in s])

    async def close(self):
        if self._exchange:
            await self._exchange.close()
            self._exchange = None


exchange_service = ExchangeService()
