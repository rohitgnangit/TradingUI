"use client"

import { useEffect, useState } from "react";
import OrderPanel from "@/components/OrderPanel/OrderPanel";
import Chart from "@/components/Chart/Chart";
import PositionsTable from "@/components/PositionsTable/PositionsTable"
import useWebSocket from "@/hooks/useWebSocket";
import Selector from "@/components/Selector/Selector";
import TimeBtns from "@/components/TimeBtns/TimeBtns";


export default function Home() {
  const [symbol, setSymbol] = useState<string>("BTC/USDT");
  const { price, candles, dayPercentChange } = useWebSocket( symbol );

  return (
    <>
    <div className="Trade md:flex-row flex-col h-screeen w-full flex">
      <OrderPanel price={price} symbol={symbol}/>
      <div className="RightPanel md:w-[70%] w-full border-2 border-gray-200 mt-14 md:px-7 px-2 py-4 mr-3 rounded-3xl">
        <div className="flex justify-between">
          <div className="flex-col">
            <Selector price={price} dayPercentChange={dayPercentChange} symbol={symbol} setSymbol={setSymbol}/>
          </div>
            <TimeBtns/>
        </div>
        <Chart candles={candles} symbol={symbol}/>
        <PositionsTable/>
      </div>
    </div>
    </>
  );
}
