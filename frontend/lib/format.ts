import { USDC_DECIMALS, SECONDS_PER_DAY } from "./constants";

export function formatUSDC(amount: bigint): string {
  const num = Number(amount) / 10 ** USDC_DECIMALS;
  if (num < 0.000001) return "0.000000";
  if (num < 0.01) return num.toFixed(6);
  if (num < 1) return num.toFixed(4);
  if (num < 1000) return num.toFixed(2);
  return num.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

export function formatUSDCLive(amount: bigint): string {
  const num = Number(amount) / 10 ** USDC_DECIMALS;
  return num.toFixed(6);
}

export function parseUSDC(amount: string): bigint {
  const num = parseFloat(amount);
  if (isNaN(num) || num <= 0) return 0n;
  return BigInt(Math.floor(num * 10 ** USDC_DECIMALS));
}

export function ratePerDayToPerSecond(usdcPerDay: number): bigint {
  return BigInt(Math.floor((usdcPerDay * 10 ** USDC_DECIMALS) / SECONDS_PER_DAY));
}

export function ratePerSecondToPerDay(ratePerSecond: bigint): number {
  return (Number(ratePerSecond) * SECONDS_PER_DAY) / 10 ** USDC_DECIMALS;
}

export function daysToSeconds(days: number): bigint {
  return BigInt(Math.floor(days * SECONDS_PER_DAY));
}

export function secondsToDays(seconds: bigint): number {
  return Number(seconds) / SECONDS_PER_DAY;
}

export function formatAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function formatTimestamp(ts: bigint): string {
  return new Date(Number(ts) * 1000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function progressPercent(startTime: bigint, stopTime: bigint): number {
  const now = BigInt(Math.floor(Date.now() / 1000));
  if (now >= stopTime) return 100;
  if (now <= startTime) return 0;
  const total = Number(stopTime - startTime);
  const elapsed = Number(now - startTime);
  return Math.min(100, Math.floor((elapsed / total) * 100));
}
