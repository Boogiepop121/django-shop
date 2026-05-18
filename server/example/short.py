import asyncio
import aiohttp
import pandas as pd
import numpy as np

# ======================
# 基础配置
# ======================
BASE_URL = "https://www.okx.com"
PROXY = "http://127.0.0.1:7890"
SEM_LIMIT = 10
TOP_N = 1000

TF_TREND = "4H"
TF_ENTRY = "15m"

LIMIT_4H = 120
LIMIT_15M = 120

# ======================
# 技术指标
# ======================
def ma(series, n):
    return series.rolling(n).mean()

def macd(series, fast=12, slow=26, signal=9):
    ema_fast = series.ewm(span=fast).mean()
    ema_slow = series.ewm(span=slow).mean()
    dif = ema_fast - ema_slow
    dea = dif.ewm(span=signal).mean()
    hist = dif - dea
    return dif, dea, hist

def rsi(series, n=14):
    delta = series.diff()
    gain = delta.clip(lower=0)
    loss = -delta.clip(upper=0)
    avg_gain = gain.rolling(n).mean()
    avg_loss = loss.rolling(n).mean()
    rs = avg_gain / avg_loss
    return 100 - (100 / (1 + rs))

# ======================
# OKX 接口
# ======================
async def fetch(session, url, params=None):
    async with session.get(url, params=params, proxy=PROXY, timeout=10) as r:
        return await r.json()

async def get_symbols(session):
    url = f"{BASE_URL}/api/v5/public/instruments"
    data = await fetch(session, url, {"instType": "SWAP"})
    df = pd.DataFrame(data["data"])
    df = df[df["settleCcy"] == "USDT"]
    return df["instId"].tolist()[:TOP_N]

async def get_kline(session, instId, bar, limit):
    url = f"{BASE_URL}/api/v5/market/candles"
    data = await fetch(session, url, {
        "instId": instId,
        "bar": bar,
        "limit": limit
    })
    df = pd.DataFrame(data["data"], columns=[
        "ts","o","h","l","c","vol","volCcy","volCcyQuote","confirm"
    ])
    df = df.astype(float)
    return df.iloc[::-1]

# ======================
# 策略判断
# ======================
async def check_symbol(sem, session, instId, result):
    async with sem:
        try:
            # ===== 4H 趋势 =====
            df_4h = await get_kline(session, instId, TF_TREND, LIMIT_4H)
            close_4h = df_4h["c"]

            ma20 = ma(close_4h, 20)
            ma60 = ma(close_4h, 60)
            _, _, hist_4h = macd(close_4h)

            if not (
                ma20.iloc[-1] < ma60.iloc[-1] and
                hist_4h.iloc[-1] < 0
            ):
                return

            # ===== 15M 入场 =====
            df_15m = await get_kline(session, instId, TF_ENTRY, LIMIT_15M)
            close_15m = df_15m["c"]
            volume = df_15m["vol"]

            dif, dea, _ = macd(close_15m)
            rsi_val = rsi(close_15m)

            rsi_down = rsi_val.iloc[-1] < rsi_val.iloc[-2]
            vol_ratio = volume.iloc[-1] / volume.rolling(5).mean().iloc[-1]

            if (
                dif.iloc[-1] < dea.iloc[-1] and
                rsi_val.iloc[-1] < 50 and
                rsi_down and
                vol_ratio > 1.0
            ):
                result.append(instId)

        except Exception:
            pass

# ======================
# 主入口
# ======================
async def main():
    sem = asyncio.Semaphore(SEM_LIMIT)
    result = []

    async with aiohttp.ClientSession() as session:
        symbols = await get_symbols(session)
        tasks = [
            check_symbol(sem, session, s, result)
            for s in symbols
        ]
        await asyncio.gather(*tasks)

    print("\n📉 符合【趋势确认 + 动量验证】做空条件的币种：\n")
    for s in result:
        print(s)

if __name__ == "__main__":
    asyncio.run(main())
