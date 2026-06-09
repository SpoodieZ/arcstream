"use client";

import { useState, useEffect } from "react";
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import Link from "next/link";
import { useLang } from "@/lib/i18n/LanguageContext";
import { formatUSDC, ratePerDayToPerSecond, daysToSeconds, formatAddress } from "@/lib/format";
import { useUSDCBalance, useUSDCAllowance } from "@/hooks/useStream";
import { STREAM_CONTRACT_ADDRESS, USDC_ADDRESS, EXPLORER_URL } from "@/lib/constants";
import { STREAM_ABI, ERC20_ABI } from "@/lib/abi";

export default function CreatePage() {
  const { address, isConnected } = useAccount();
  const { tr } = useLang();
  const c = tr.create;

  const [recipient, setRecipient] = useState("");
  const [ratePerDay, setRatePerDay] = useState("");
  const [days, setDays] = useState("");
  const [step, setStep] = useState<"form" | "done">("form");
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>();

  const { data: usdcBalance } = useUSDCBalance(address);
  const { data: allowance, refetch: refetchAllowance } = useUSDCAllowance(address);

  const rate = parseFloat(ratePerDay) || 0;
  const duration = parseFloat(days) || 0;
  const totalUSDC = rate * duration;
  const totalBigInt = BigInt(Math.floor(totalUSDC * 1_000_000));
  const ratePerSecond = ratePerDayToPerSecond(rate);
  const durationSeconds = daysToSeconds(duration);
  const needsApprove = !allowance || allowance < totalBigInt;

  const { writeContract: writeApprove, data: approveHash, isPending: approvePending } = useWriteContract();
  const { writeContract: writeCreate, data: createHash, isPending: createPending } = useWriteContract();

  const { isLoading: approveConfirming, isSuccess: approveSuccess } = useWaitForTransactionReceipt({ hash: approveHash });
  const { isLoading: createConfirming, isSuccess: createSuccess } = useWaitForTransactionReceipt({ hash: createHash });

  useEffect(() => {
    if (approveSuccess) refetchAllowance();
  }, [approveSuccess]);

  useEffect(() => {
    if (createSuccess && createHash) { setStep("done"); setTxHash(createHash); }
  }, [createSuccess, createHash]);

  const isSelfSend = !!address && recipient.toLowerCase() === address.toLowerCase();

  const isFormValid =
    recipient.startsWith("0x") &&
    recipient.length === 42 &&
    !isSelfSend &&
    rate > 0 &&
    duration > 0 &&
    totalBigInt > 0n &&
    (!usdcBalance || usdcBalance >= totalBigInt);

  if (!isConnected) {
    return (
      <div className="max-w-lg mx-auto px-4 pt-20 text-center">
        <div className="card p-12 space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-arc-cyan/10 border border-arc-cyan/20 flex items-center justify-center mx-auto">
            <svg className="w-8 h-8 text-arc-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">{c.connect_title}</h2>
            <p className="text-arc-muted">{c.connect_subtitle}</p>
          </div>
          <div className="flex justify-center"><ConnectButton /></div>
        </div>
      </div>
    );
  }

  if (step === "done") {
    return (
      <div className="max-w-lg mx-auto px-4 pt-20 text-center animate-fade-in">
        <div className="card p-10 space-y-6">
          <div className="w-16 h-16 rounded-full bg-arc-success/10 border border-arc-success/30 flex items-center justify-center mx-auto">
            <svg className="w-8 h-8 text-arc-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">{c.success.title}</h2>
            <p className="text-arc-muted">
              {c.success.subtitle}{" "}
              <span className="text-white font-mono">{formatAddress(recipient)}</span>
            </p>
          </div>
          <div className="bg-arc-surface-2 rounded-xl p-4 text-left space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-arc-muted">{c.success.rate}</span>
              <span className="text-white">{rate} {c.success.rate_unit}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-arc-muted">{c.success.duration}</span>
              <span className="text-white">{duration} {c.success.duration_unit}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-arc-muted">{c.success.total}</span>
              <span className="text-arc-cyan font-medium">{totalUSDC.toFixed(2)} USDC</span>
            </div>
          </div>
          {txHash && (
            <a href={`${EXPLORER_URL}/tx/${txHash}`} target="_blank" rel="noopener noreferrer"
              className="text-sm text-arc-cyan hover:underline flex items-center justify-center gap-1">
              {c.success.explorer}
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          )}
          <div className="flex gap-3">
            <button
              onClick={() => { setStep("form"); setRecipient(""); setRatePerDay(""); setDays(""); }}
              className="flex-1 btn-outline py-3 text-sm"
            >
              {c.success.create_another}
            </button>
            <Link href="/dashboard" className="flex-1 btn-primary py-3 text-sm text-center">
              {c.success.dashboard}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 pt-12 pb-20 animate-fade-in">
      <div className="mb-8">
        <p className="section-label mb-2">{c.label}</p>
        <h1 className="text-3xl font-bold text-white">{c.title}</h1>
        <p className="text-arc-muted mt-2">{c.subtitle}</p>
      </div>

      {usdcBalance !== undefined && (
        <div className="flex items-center justify-between bg-arc-surface border border-arc-border rounded-xl px-4 py-3 mb-6 text-sm">
          <span className="text-arc-muted">{c.balance_label}</span>
          <span className="text-white font-medium font-mono">{formatUSDC(usdcBalance)} USDC</span>
        </div>
      )}

      <div className="card p-6 space-y-6">
        {/* Recipient */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">{c.form.recipient_label}</label>
          <input
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder={c.form.recipient_placeholder}
            className="input-field font-mono text-sm"
          />
          {recipient && !recipient.startsWith("0x") && (
            <p className="text-arc-danger text-xs mt-1">{c.form.recipient_error_prefix}</p>
          )}
          {recipient && recipient.length > 0 && recipient.length !== 42 && (
            <p className="text-arc-danger text-xs mt-1">{c.form.recipient_error_length}</p>
          )}
          {isSelfSend && (
            <p className="text-arc-danger text-xs mt-1">❌ Cannot stream to your own wallet address</p>
          )}
        </div>

        {/* Rate */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">{c.form.rate_label}</label>
          <div className="relative">
            <input
              type="number"
              value={ratePerDay}
              onChange={(e) => setRatePerDay(e.target.value)}
              placeholder="10"
              min="0.01"
              step="0.01"
              className="input-field pr-16"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-arc-muted text-sm">
              {c.form.rate_unit}
            </span>
          </div>
          {rate > 0 && (
            <p className="text-xs text-arc-muted mt-1">
              {c.form.rate_hint.replace("{rate}", (rate / 86400).toFixed(8))}
            </p>
          )}
        </div>

        {/* Duration */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">{c.form.duration_label}</label>
          <div className="relative">
            <input
              type="number"
              value={days}
              onChange={(e) => setDays(e.target.value)}
              placeholder="30"
              min="1"
              step="1"
              className="input-field pr-16"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-arc-muted text-sm">
              {c.form.duration_unit}
            </span>
          </div>
        </div>

        {/* Summary */}
        {rate > 0 && duration > 0 && (
          <div className="bg-arc-surface-2 border border-arc-border rounded-xl p-4 space-y-2 text-sm animate-fade-in">
            <div className="flex justify-between">
              <span className="text-arc-muted">{c.form.summary.total}</span>
              <span className="text-white font-medium">{totalUSDC.toFixed(2)} USDC</span>
            </div>
            <div className="flex justify-between">
              <span className="text-arc-muted">{c.form.summary.rate}</span>
              <span className="text-white">{rate} {c.form.summary.rate_unit}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-arc-muted">{c.form.summary.ends}</span>
              <span className="text-white">
                {new Date(Date.now() + duration * 86400 * 1000).toLocaleDateString("en-US", {
                  month: "short", day: "numeric", year: "numeric",
                })}
              </span>
            </div>
            {usdcBalance !== undefined && usdcBalance < totalBigInt && (
              <div className="pt-2 border-t border-arc-border text-arc-danger text-xs">
                {c.form.summary.insufficient
                  .replace("{need}", totalUSDC.toFixed(2))
                  .replace("{have}", formatUSDC(usdcBalance))}
              </div>
            )}
          </div>
        )}

        {/* Buttons */}
        <div className="pt-2">
          {needsApprove ? (
            <button
              onClick={() => writeApprove({ address: USDC_ADDRESS, abi: ERC20_ABI, functionName: "approve", args: [STREAM_CONTRACT_ADDRESS, totalBigInt] })}
              disabled={!isFormValid || approvePending || approveConfirming}
              className="w-full btn-primary py-3.5 text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {approvePending || approveConfirming ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  {approvePending ? c.form.confirming_wallet : c.form.approving}
                </span>
              ) : (
                c.form.approve_btn.replace("{amount}", totalUSDC.toFixed(2))
              )}
            </button>
          ) : (
            <button
              onClick={() => writeCreate({ address: STREAM_CONTRACT_ADDRESS, abi: STREAM_ABI, functionName: "createStream", args: [recipient as `0x${string}`, ratePerSecond, durationSeconds] })}
              disabled={!isFormValid || createPending || createConfirming}
              className="w-full btn-primary py-3.5 text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {createPending || createConfirming ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  {createPending ? c.form.confirming_wallet : c.form.creating}
                </span>
              ) : (
                c.form.create_btn
              )}
            </button>
          )}
        </div>

        <p className="text-xs text-arc-muted text-center">{c.form.note}</p>
      </div>
    </div>
  );
}
