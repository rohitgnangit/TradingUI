"use client";

import { useEffect, useRef, useState } from "react";
import { Candle } from "@/types/market";
import { BinanceTradeMessage, BinanceKlineMessage, BinanceTickerMessage } from "@/types/websocket";
import { UTCTimestamp } from "lightweight-charts";


export default function useWebSocket(symbol: string) {
  let symbolLower = symbol.toLowerCase().replace("/", "");

  const [price, setPrice] = useState(0);
  const [candles, setCandles] = useState<Candle[]>([]);
  const [dayPercentChange, setDayPercentChange] = useState(0)

  const tradeWsRef = useRef<WebSocket | null>(null);
  const klineWsRef = useRef<WebSocket | null>(null);
  const tickerWsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    setPrice(0);
    setCandles([]);
    // Live Price
    tradeWsRef.current = new WebSocket(
      `wss://stream.binance.com:9443/ws/${symbolLower}@trade`
    );

    tradeWsRef.current.onmessage = (e) => {
      const data: BinanceTradeMessage = JSON.parse(e.data);
      setPrice(Number(data.p));
    };

    // Live Kline/Candles
    klineWsRef.current = new WebSocket(
        `wss://stream.binance.com:9443/ws/${symbolLower}@kline_1m`
    );

    klineWsRef.current.onmessage = (e) => {
      const msg: BinanceKlineMessage = JSON.parse(e.data);
      const k = msg.k;

      const candle: Candle = {
        time: (k.t / 1000) as UTCTimestamp,
        open: Number(k.o),
        high: Number(k.h),
        low: Number(k.l),
        close: Number(k.c),
      };

      setCandles((prev) => {
        if (!prev.length) return [candle];
        const last = prev[prev.length - 1];
        return last.time === candle.time
          ? [...prev.slice(0, -1), candle]
          : [...prev, candle];
      });
    };

    // Live 24hr Ticker for Day Percent Change
    tickerWsRef.current = new WebSocket(
      `wss://stream.binance.com:9443/ws/${symbolLower}@ticker`
    );
    tickerWsRef.current.onmessage = (e) => {
      const data: BinanceTickerMessage = JSON.parse(e.data);
      setDayPercentChange(Number(data.P));
    };

    // Cleaning up websockets on symbol change
    return () => {
      tradeWsRef.current?.close();
      klineWsRef.current?.close();
      tickerWsRef.current?.close();
    };


  }, [symbolLower]);

  return { price, candles, dayPercentChange };
}


