"use client";

import { useEffect } from "react";

export default function Settings() {
  useEffect(() => {
    if (
      process.env.NEXT_PUBLIC_BINANCE_API_KEY &&
      !localStorage.getItem("BINANCE_API_KEY")
    ) {
      localStorage.setItem(
        "BINANCE_API_KEY",
        process.env.NEXT_PUBLIC_BINANCE_API_KEY
      );
    }

    if (
      process.env.NEXT_PUBLIC_BINANCE_SECRET_KEY &&
      !localStorage.getItem("BINANCE_SECRET_KEY")
    ) {
      localStorage.setItem(
        "BINANCE_SECRET_KEY",
        process.env.NEXT_PUBLIC_BINANCE_SECRET_KEY
      );
    }
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-lg font-semibold">Settings</h1>
      <p className="text-sm text-gray-600">
        API keys initialized from environment variables.
      </p>
    </div>
  );
}
