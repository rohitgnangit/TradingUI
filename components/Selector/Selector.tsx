"use client";

type ChartProps = {
    price: number;
    dayPercentChange: number;
    symbol: string;
    setSymbol: (symbol: string) => void;
}

export default function Selector({ price, dayPercentChange, symbol, setSymbol }: ChartProps) {

  return (
    <div className="flex-col justify-center items-center text-sm text-gray-800 mb-2 font-semibold">
      <select
        value={symbol}
        onChange={(e) => setSymbol(e.target.value)}
        className="w-[55%] outline-none mb-2 h-full cursor-pointer"
      >
        <option value="BTC/USDT">BTC/USDT</option>
        <option value="ETH/USDT">ETH/USDT</option>
        <option value="BNB/USDT">BNB/USDT</option>
      </select>

       <div className="bottom flex items-center gap-3 mb-1">
                <div className="Price text-2xl font-bold">${price}</div>
                <div className={`Percentage ${dayPercentChange < 0 ? "bg-red-100 text-red-600" : ""} bg-green-100 text-xs text-green-600 px-1 py-0.5 font-bold rounded-lg`}>{dayPercentChange}%</div>
            </div>
    </div>
  );
}
