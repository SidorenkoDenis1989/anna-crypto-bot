import pandas as pd
import numpy as np
import ta
from app.models.market import OHLCV, EntrySignal


class AnalysisService:
    def ohlcv_to_df(self, candles: list[OHLCV]) -> pd.DataFrame:
        df = pd.DataFrame([c.model_dump() for c in candles])
        df["timestamp"] = pd.to_datetime(df["timestamp"], unit="ms")
        df.set_index("timestamp", inplace=True)
        return df

    def compute_indicators(self, df: pd.DataFrame) -> pd.DataFrame:
        # RSI
        df["rsi"] = ta.momentum.RSIIndicator(df["close"], window=14).rsi()

        # MACD
        macd = ta.trend.MACD(df["close"])
        df["macd"] = macd.macd()
        df["macd_signal"] = macd.macd_signal()
        df["macd_diff"] = macd.macd_diff()

        # Bollinger Bands
        bb = ta.volatility.BollingerBands(df["close"], window=20)
        df["bb_upper"] = bb.bollinger_hband()
        df["bb_lower"] = bb.bollinger_lband()
        df["bb_mid"] = bb.bollinger_mavg()

        # EMA
        df["ema_20"] = ta.trend.EMAIndicator(df["close"], window=20).ema_indicator()
        df["ema_50"] = ta.trend.EMAIndicator(df["close"], window=50).ema_indicator()

        # Volume SMA
        df["volume_sma"] = df["volume"].rolling(window=20).mean()

        return df

    def detect_entry_signal(
        self, symbol: str, timeframe: str, candles: list[OHLCV]
    ) -> EntrySignal:
        df = self.ohlcv_to_df(candles)
        df = self.compute_indicators(df)
        last = df.iloc[-1]

        signals = []
        score = 0.0

        rsi = last.get("rsi", 50)
        if rsi < 30:
            signals.append("RSI oversold")
            score += 0.3
        elif rsi > 70:
            signals.append("RSI overbought")
            score -= 0.3

        if last.get("macd_diff", 0) > 0 and df.iloc[-2].get("macd_diff", 0) <= 0:
            signals.append("MACD bullish crossover")
            score += 0.35
        elif last.get("macd_diff", 0) < 0 and df.iloc[-2].get("macd_diff", 0) >= 0:
            signals.append("MACD bearish crossover")
            score -= 0.35

        close = last["close"]
        bb_lower = last.get("bb_lower", close)
        bb_upper = last.get("bb_upper", close)
        if close <= bb_lower:
            signals.append("Price at Bollinger lower band")
            score += 0.2
        elif close >= bb_upper:
            signals.append("Price at Bollinger upper band")
            score -= 0.2

        ema_20 = last.get("ema_20", close)
        ema_50 = last.get("ema_50", close)
        if close > ema_20 > ema_50:
            signals.append("Price above EMA20 > EMA50 (uptrend)")
            score += 0.15
        elif close < ema_20 < ema_50:
            signals.append("Price below EMA20 < EMA50 (downtrend)")
            score -= 0.15

        if score > 0.3:
            direction = "BUY"
        elif score < -0.3:
            direction = "SELL"
        else:
            direction = "NEUTRAL"

        return EntrySignal(
            symbol=symbol,
            timeframe=timeframe,
            signal=direction,
            strength=min(abs(score), 1.0),
            price=float(close),
            indicators={
                "rsi": round(float(rsi), 2) if not np.isnan(rsi) else None,
                "macd": round(float(last.get("macd", 0)), 4),
                "macd_signal": round(float(last.get("macd_signal", 0)), 4),
                "bb_upper": round(float(bb_upper), 4),
                "bb_lower": round(float(bb_lower), 4),
                "ema_20": round(float(ema_20), 4),
                "ema_50": round(float(ema_50), 4),
                "signals": signals,
            },
            timestamp=int(candles[-1].timestamp),
        )


analysis_service = AnalysisService()
