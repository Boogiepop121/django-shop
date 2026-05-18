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

BAR = "5m"
LIMIT = 200
RR = 2  # 盈亏比

# ======================
# 指标函数
# ======================
def smma(series, length):
    smma = series.copy()
    smma.iloc[:length] = series.iloc[:length].mean()
    for i in range(length, len(series)):
        smma.iloc[i] = (smma.iloc[i-1] * (length - 1) + series.iloc[i]) / length
    return smma

def rsi(series, length=14):
    delta = series.diff()
    gain = delta.clip(lower=0)
    loss = -delta.clip(upper=0)
    avg_gain = gain.rolling(length).mean()
    avg_loss = loss.rolling(length).mean()
    rs = avg_gain / avg_loss
    return 100 - (100 / (1 + rs))

def atr(df, length=14):
    tr = np.maximum(
        df["high"] - df["low"],
        np.maximum(
            abs(df["high"] - df["close"].shift()),
            abs(df["low"] - df["close"].shift())
        )
    )
    return tr.rolling(length).mean()

def find_last_fractal_low(df, lookback=6):
    for i in range(len(df)-3, len(df)-lookback, -1):
        if (
            df["low"].iloc[i] < df["low"].iloc[i-1] and
            df["low"].iloc[i] < df["low"].iloc[i-2] and
            df["low"].iloc[i] < df["low"].iloc[i+1] and
            df["low"].iloc[i] < df["low"].iloc[i+2]
        ):
            return df["low"].iloc[i]
    return None

def find_last_fractal_high(df, lookback=6):
    for i in range(len(df)-3, len(df)-lookback, -1):
        if (
            df["high"].iloc[i] > df["high"].iloc[i-1] and
            df["high"].iloc[i] > df["high"].iloc[i-2] and
            df["high"].iloc[i] > df["high"].iloc[i+1] and
            df["high"].iloc[i] > df["high"].iloc[i+2]
        ):
            return df["high"].iloc[i]
    return None

# ======================
# 策略判断 + 价格计算
# ======================
def strategy_check(df):
    df["smma21"] = smma(df["close"], 21)
    df["smma50"] = smma(df["close"], 50)
    df["rsi"] = rsi(df["close"])
    df["atr"] = atr(df)

    if df["atr"].iloc[-1] < df["atr"].rolling(20).mean().iloc[-1] * 0.8:
        return None

    entry = df["close"].iloc[-1]

    # ===== 做多 =====
    if df["smma21"].iloc[-1] > df["smma50"].iloc[-1] and df["rsi"].iloc[-1] > 48:
        sl = find_last_fractal_low(df)
        if sl:
            sl *= 0.999  # 防止被刚好扫
            tp = entry + RR * (entry - sl)
            return {
                "side": "LONG",
                "entry": entry,
                "sl": sl,
                "tp": tp
            }

    # ===== 做空 =====
    if df["smma21"].iloc[-1] < df["smma50"].iloc[-1] and df["rsi"].iloc[-1] < 52:
        sl = find_last_fractal_high(df)
        if sl:
            sl *= 1.001
            tp = entry - RR * (sl - entry)
            return {
                "side": "SHORT",
                "entry": entry,
                "sl": sl,
                "tp": tp
            }

    return None

# ======================
# OKX API
# ======================
async def fetch_kline(session, inst):
    url = f"{BASE_URL}/api/v5/market/candles"
    params = {"instId": inst, "bar": BAR, "limit": LIMIT}
    async with session.get(url, params=params, proxy=PROXY) as resp:
        data = await resp.json()
        if data["code"] != "0":
            return None
        df = pd.DataFrame(
            data["data"],
            columns=["ts","open","high","low","close","vol","volCcy","volCcyQuote","confirm"]
        )
        df = df.astype(float)
        return df.sort_values("ts")

# ======================
# 主扫描
# ======================
async def main():
    async with aiohttp.ClientSession() as session:
        tickers = await session.get(
            f"{BASE_URL}/api/v5/market/tickers?instType=SWAP",
            proxy=PROXY
        )
        data = await tickers.json()
        symbols = [
            d["instId"] for d in data["data"]
            if d["instId"].endswith("USDT-SWAP")
        ][:TOP_N]

        sem = asyncio.Semaphore(SEM_LIMIT)

        async def run(inst):
            async with sem:
                df = await fetch_kline(session, inst)
                if df is None or len(df) < 100:
                    return
                res = strategy_check(df)
                if res:
                    print(
                        f"{inst} | {res['side']} | "
                        f"Entry: {res['entry']:.4f} | "
                        f"SL: {res['sl']:.4f} | "
                        f"TP: {res['tp']:.4f}"
                    )

        await asyncio.gather(*[run(s) for s in symbols])

if __name__ == "__main__":
    asyncio.run(main())
