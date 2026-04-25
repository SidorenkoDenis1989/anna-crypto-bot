from fastapi import APIRouter, WebSocket, WebSocketDisconnect, HTTPException
from app.models.market import AnalysisRequest, EntrySignal, TickerInfo
from app.services.exchange_service import exchange_service
from app.services.analysis_service import analysis_service
import asyncio
import json

router = APIRouter()


@router.get("/markets", response_model=list[str])
async def get_markets():
    try:
        return await exchange_service.fetch_markets()
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))


@router.get("/ticker/{symbol:path}", response_model=TickerInfo)
async def get_ticker(symbol: str):
    try:
        return await exchange_service.fetch_ticker(symbol.upper())
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))


@router.post("/analyze", response_model=EntrySignal)
async def analyze(req: AnalysisRequest):
    try:
        candles = await exchange_service.fetch_ohlcv(
            req.symbol.upper(), req.timeframe, req.limit
        )
        return analysis_service.detect_entry_signal(req.symbol, req.timeframe, candles)
    except Exception as e:
        raise HTTPException(status_code=502, detail=str(e))


@router.websocket("/ws/ticker/{symbol:path}")
async def websocket_ticker(websocket: WebSocket, symbol: str):
    await websocket.accept()
    try:
        while True:
            ticker = await exchange_service.fetch_ticker(symbol.upper())
            await websocket.send_text(ticker.model_dump_json())
            await asyncio.sleep(5)
    except WebSocketDisconnect:
        pass
    except Exception as e:
        await websocket.close(code=1011, reason=str(e))
