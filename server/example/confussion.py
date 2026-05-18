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
BAR = "1H"
LIMIT = 120

MIN_VOL = 1_500_000      # 成交量过滤
MIN_ATR_RATIO = 0.004   # 波动率过滤
MIN_ADX = 20
MIN_R = 1.5             # 最低收益风险比

# ======================
# 技术指标
# ======================
def calc_macd(close, fast=12, slow=26, signal=9):
    ema_fast = close.ewm(span=fast).mean()
    ema_slow = close.ewm(span=slow).mean()
    dif = ema_fast - ema_slow
    dea = dif.ewm(span=signal).mean()
    return dif, dea

def calc_kdj(df, n=9):
    low = df['low'].rolling(n).min()
    high = df['high'].rolling(n).max()
    rsv = (df['close'] - low) / (high - low) * 100
    k = rsv.ewm(com=2).mean()
    d = k.ewm(com=2).mean()
    j = 3 * k - 2 * d
    return k, d, j

def calc_atr(df, n=14):
    tr = pd.concat([
        df['high'] - df['low'],
        (df['high'] - df['close'].shift()).abs(),
        (df['low'] - df['close'].shift()).abs()
    ], axis=1).max(axis=1)
    return tr.rolling(n).mean()

def calc_adx(df, n=14):
    up = df['high'].diff()
    down = -df['low'].diff()
    plus_dm = np.where((up > down) & (up > 0), up, 0)
    minus_dm = np.where((down > up) & (down > 0), down, 0)
    atr = calc_atr(df, n)
    plus_di = 100 * pd.Series(plus_dm).rolling(n).sum() / atr
    minus_di = 100 * pd.Series(minus_dm).rolling(n).sum() / atr
    dx = abs(plus_di - minus_di) / (plus_di + minus_di) * 100
    return dx.rolling(n).mean()

# ======================
# OKX 接口
# ======================
async def fetch_symbols(session):
    url = f"{BASE_URL}/api/v5/market/tickers?instType=SWAP"
    async with session.get(url, proxy=PROXY) as r:
        data = await r.json()
        return [i['instId'] for i in data['data'] if i['instId'].endswith("USDT-SWAP")]

async def fetch_kline(session, instId):
    url = f"{BASE_URL}/api/v5/market/candles"
    params = {"instId": instId, "bar": BAR, "limit": LIMIT}
    async with session.get(url, params=params, proxy=PROXY) as r:
        data = await r.json()
        if 'data' not in data:
            return None
        df = pd.DataFrame(
            data['data'],
            columns=["ts","open","high","low","close","vol","volCcy","volCcyQuote","confirm"]
        ).astype(float)
        return df.iloc[::-1].reset_index(drop=True)

# ======================
# 币种是否值得做
# ======================
def coin_is_tradeable(df):
    vol = df['vol'].rolling(20).mean().iloc[-1]
    atr = calc_atr(df).iloc[-1]
    adx = calc_adx(df).iloc[-1]
    atr_ratio = atr / df['close'].iloc[-1]

    return (
        vol > MIN_VOL and
        atr_ratio > MIN_ATR_RATIO and
        adx > MIN_ADX
    )

# ======================
# 信号 + 进出场
# ======================
def generate_trade_plan(df):
    if not coin_is_tradeable(df):
        return None

    close = df['close']
    dif, dea = calc_macd(close)
    k, d, j = calc_kdj(df)
    atr = calc_atr(df).iloc[-1]

    macd_now, macd_prev = dif.iloc[-1], dif.iloc[-2]
    dea_now, dea_prev = dea.iloc[-1], dea.iloc[-2]
    k_now, k_prev = k.iloc[-1], k.iloc[-2]
    d_now, d_prev = d.iloc[-1], d.iloc[-2]

    macd_golden = macd_prev < dea_prev and macd_now > dea_now
    macd_dead = macd_prev > dea_prev and macd_now < dea_now
    kdj_golden = k_prev < d_prev and k_now > d_now
    kdj_dead = k_prev > d_prev and k_now < d_now

    price = close.iloc[-1]

    # ===== B+ 顺趋势做多 =====
    if macd_now > 0 and kdj_golden and k_now < 50:
        entry = close.tail(3).median()
        stop = df['low'].tail(5).min()
        r = (price - entry) / (entry - stop)
        if r >= MIN_R:
            return {
                "type": "B+ 多",
                "entry": round(entry, 4),
                "stop": round(stop, 4),
                "tp1": round(entry + (entry - stop), 4),
                "tp2": round(entry + 2 * (entry - stop), 4),
                "R": round(r, 2)
            }

    # ===== A+ 反转做多 =====
    if macd_golden and kdj_golden and macd_now < 0 and k_now < 25:
        entry = price
        stop = df['low'].iloc[-1]
        r = (entry - stop) / atr
        if r >= MIN_R:
            return {
                "type": "A+ 多",
                "entry": round(entry, 4),
                "stop": round(stop, 4),
                "tp1": round(entry + atr, 4),
                "tp2": "MACD 到 0 轴",
                "R": round(r, 2)
            }

    # ===== S1+ 趋势做空 =====
    if macd_now < 0 and macd_dead and kdj_dead:
        entry = price
        stop = df['high'].tail(5).max()
        r = (stop - entry) / (entry - (entry - atr))
        if r >= MIN_R:
            return {
                "type": "S1+ 空",
                "entry": round(entry, 4),
                "stop": round(stop, 4),
                "tp1": round(entry - (stop - entry), 4),
                "tp2": round(entry - 2 * (stop - entry), 4),
                "R": round(r, 2)
            }

    return None

# ======================
# 扫描器
# ======================
async def scan_symbol(sem, session, instId):
    async with sem:
        df = await fetch_kline(session, instId)
        if df is None or len(df) < 80:
            return None
        plan = generate_trade_plan(df)
        if plan:
            return instId, plan
        return None

async def main():
    sem = asyncio.Semaphore(SEM_LIMIT)
    async with aiohttp.ClientSession() as session:
        symbols = await fetch_symbols(session)
        tasks = [scan_symbol(sem, session, s) for s in symbols]
        results = await asyncio.gather(*tasks)

        print("\n====== 可执行交易计划 ======\n")
        for r in results:
            if r:
                sym, plan = r
                print(f"{sym} | {plan}")

if __name__ == "__main__":
    asyncio.run(main())
