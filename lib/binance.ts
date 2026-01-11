// src/lib/binance.ts

const BASE_URL = process.env.NEXT_PUBLIC_BINANCE_TESTNET_URL!;

async function hmacSHA256(message: string, secret: string) {
     console.log("Base URL",BASE_URL);
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    enc.encode(message)
  );

  return Array.from(new Uint8Array(signature))
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function signedRequest(
  endpoint: string,
  query: string,
  apiKey: string,
  secretKey: string
) {
  const signature = await hmacSHA256(query, secretKey);

  const url = `${BASE_URL}${endpoint}?${query}&signature=${signature}`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "X-MBX-APIKEY": apiKey,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.msg || "Binance API error");
  }

  return data;
}
