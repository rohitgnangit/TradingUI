import { UTCTimestamp } from "lightweight-charts";

export type Candle {
    time: UTCTimestamp;
    open: number;
    high: number;
    low: number;
    close: number;
}