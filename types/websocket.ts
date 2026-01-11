
export type BinanceTradeMessage = {
    p: number, // price
}

export type BinanceKlineMessage = {
  k: {
    t: number; // start time
    o: string;
    h: string;
    l: string;
    c: string;
    x: boolean; // is closed
  };
};

export type BinanceTickerMessage = {
  P: string, //24hr percentage
}