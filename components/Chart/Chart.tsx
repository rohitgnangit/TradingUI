"use client"

import { useEffect, useRef } from 'react';
import { createChart, IChartApi, CandlestickData, ISeriesApi, UTCTimestamp, CandlestickSeries } from "lightweight-charts";
import { Candle } from '@/types/market';

type ChartProps = {
    candles: Candle[];
    symbol: string;
}

const Chart = ({  candles, symbol }: ChartProps) => {
   const symbolLower = symbol.toUpperCase().replace("/", "");

   const containerRef = useRef<HTMLDivElement>(null);
   const chartRef = useRef<IChartApi | null>(null)
   const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);

//    create chart once component mounts
   useEffect(() => {
     if(!containerRef.current) return;
     chartRef.current = createChart(containerRef.current, {
         width: containerRef.current.clientWidth,
         height: 300,
         layout: {
            background: { color: "#ffffff" },
            textColor: "#111827",
         },
         grid: {
            vertLines: { color:  "#e5e7eb"},
            horzLines: { color: "#e5e7eb" }
         },
         rightPriceScale: {
            scaleMargins: {
            top: 0.15,
            bottom: 0.15,
            },
          },
     });
     
     seriesRef.current = chartRef.current.addSeries(CandlestickSeries);

    const resizeObserver = new ResizeObserver(entries => {
    const { width, height } = entries[0].contentRect;
    chartRef.current?.applyOptions({
      width,
      height: 300, // or height if you want dynamic
    });
  });

  resizeObserver.observe(containerRef.current);

     return () => {
       resizeObserver.disconnect();
       chartRef.current?.remove();
     }

    }, [])

    // Load Historical candles once chart and series are created
    useEffect(() => {
      if(!seriesRef.current) return;
      async function fetchHistoricalCandles() {
        const res = await fetch(`https://testnet.binance.vision/api/v3/klines?symbol=${symbolLower}&interval=1m&limit=200`);
        const data = await res.json();

        const history: CandlestickData[] = data.map((d: any) => ({
          time: (d[0] / 1000) as UTCTimestamp,
          open: parseFloat(d[1]),
          high: parseFloat(d[2]),
          low: parseFloat(d[3]),
          close: parseFloat(d[4]),
        }));
        seriesRef.current?.setData(history);
        chartRef.current?.timeScale().fitContent();
      }
      fetchHistoricalCandles();
    },[symbolLower]);

    //  Update candles whenever candles prop changes
   useEffect(() => {
    if (!seriesRef.current || candles.length === 0) return;
     const lastCandle = candles[candles.length - 1];
    seriesRef.current.update(lastCandle)
   }, [candles])
   

  return (
    <div className='Chart'>
        {/* Graph will be implemented here */}
        <div ref={containerRef} className="Graph border bg-gray-400 h-full w-full">
        </div>
    </div>
  )
}

export default Chart
