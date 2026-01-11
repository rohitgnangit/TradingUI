
import { signedRequest } from "@/lib/binance";

export function useBinanceAPI() {
  const placeMarketOrder = async (
    symbol: string,
    side: "BUY" | "SELL",
    quantity: number
  ) => {
    const apiKey = localStorage.getItem("BINANCE_API_KEY");
    const secretKey = localStorage.getItem("BINANCE_SECRET_KEY");


    if (!apiKey || !secretKey) {
      throw new Error("API keys not found");
    }

    const timestamp = Date.now();
    const query =
      `symbol=${symbol}` +
      `&side=${side}` +
      `&type=MARKET` +
      `&quantity=${quantity}` +
      `&timestamp=${timestamp}`;

    return signedRequest(
      "/api/v3/order",
      query,
      apiKey,
      secretKey
    );
  };

  return { placeMarketOrder };
}
