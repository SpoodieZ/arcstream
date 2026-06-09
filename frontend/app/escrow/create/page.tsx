"use client";

import { useState, useEffect } from "react";
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import Link from "next/link";
import { useLang } from "@/lib/i18n/LanguageContext";
import { formatUSDC, parseUSDC, formatAddress } from "@/lib/format";
import { useUSDCBalance, useUSDCAllowance } from "@/hooks/useStream";
import { ESCROW_CONTRACT_ADDRESS, USDC_ADDRESS, EXPLORER_URL } from "@/lib/constants";
import { ESCROW_ABI } from "@/lib/escrowAbi";
import { ERC20_ABI } from "@/lib/abi";

export default function EscrowCreatePage() {
  const { address, isConnected } = useAccount();
  const { tr } = useLang();
  const e = tr.escrow;

  const [freelancer, setFreelancer] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [step, setStep] = useState<"form" | "done">("form");
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>();

  const { data: usdcBalance } = useUSDCBalance(address);
  const { data: allowance, refetch: refetchAllowance } = useUSDCAllowance(address, ESCROW_CONTRACT_ADDRESS);

  const amountBigInt = parseUSDC(amount);
  const isSelf = !!address && freelancer.toLowerCase() === address.toLowerCase();
  const needsApprove = !allowance || allowance < amountBigInt;

  const isFormValid =
    freelancer.startsWith("0x") && freelancer.length === 42 && !isSelf &&
    description.trim().length > 0 &&
    amountBigInt > 0n &&
    (!usdcBalance || usdcBalance >= amountBigInt);

  const { writeContract: writeApprove, data: approveHash, isPending: approvePending } = useWriteContract();
  const { writeContract: writeCreate,  data: createHash,  isPending: createPending  } = useWriteContract();
  const { isLoading: approveConfirming, isSuccess: approveSuccess } = useWaitForTransactionReceipt({ hash: approveHash });
  const { isLoading: createConfirming,  isSuccess: createSuccess  } = useWaitForTransactionReceipt({ hash: createHash  });

  useEffect(() => {
    if (approveSuccess) refetchAllowance();
  }, [approveSuccess]);

  useEffect(() => {
    if (createSuccess && createHash) { setStep("done"); setTxHash(createHash); }
  }, [createSuccess, createHash]);

  const Spinner = () => (
    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
    </svg>
  );

  if (!isConnected) return (
    <div className="max-w-lg mx-auto px-4 pt-20 text-center">
      <div className="card p-12 space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-arc-purple/10 border border-arc-purple/20 flex items-center justify-center mx-auto">
          <svg className="w-8 h-8 text-arc-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
          </svg>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">{e.connect_title}</h2>
          <p className="text-arc-muted">{e.connect_subtitle}</p>
        </div>
        <div className="flex justify-center"><ConnectButton /></div>
      </div>
    </div>
  );

  if (step === "done") return (
    <div className="max-w-lg mx-auto px-4 pt-20 text-center animate-fade-in">
      <div className="card p-10 space-y-6">
        <div className="w-16 h-16 rounded-full bg-arc-success/10 border border-arc-success/30 flex items-center justify-center mx-auto">
          <svg className="w-8 h-8 text-arc-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
          </svg>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">{e.success.title}</h2>
          <p className="text-arc-muted">{e.success.subtitle}{" "}<span className="text-white font-mono">{formatAddress(freelancer)}</span></p>
        </div>
        <div className="bg-arc-surface-2 rounded-xl p-4 text-left space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-arc-muted">{e.success.job}</span>
            <span className="text-white truncate ml-4">{description}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-arc-muted">{e.success.amount}</span>
            <span className="text-arc-cyan font-medium">{amount} USDC</span>
          </div>
        </div>
        {txHash && (
          <a href={`${EXPLORER_URL}/tx/${txHash}`} target="_blank" rel="noopener noreferrer"
            className="text-sm text-arc-cyan hover:underline flex items-center justify-center gap-1">
            {e.success.explorer}
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
            </svg>
          </a>
        )}
        <div className="flex gap-3">
          <button onClick={() => { setStep("form"); setFreelancer(""); setDescription(""); setAmount(""); }} className="flex-1 btn-outline py-3 text-sm">
            {e.success.create_another}
          </button>
          <Link href="/dashboard" className="flex-1 btn-primary py-3 text-sm text-center">{e.success.dashboard}</Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-lg mx-auto px-4 pt-12 pb-20 animate-fade-in">
      <div className="mb-8">
        <p className="section-label mb-2" style={{color:"#6B5EF8"}}>{e.label}</p>
        <h1 className="text-3xl font-bold text-white">{e.title}</h1>
        <p className="text-arc-muted mt-2">{e.subtitle}</p>
      </div>

      {usdcBalance !== undefined && (
        <div className="flex items-center justify-between bg-arc-surface border border-arc-border rounded-xl px-4 py-3 mb-6 text-sm">
          <span className="text-arc-muted">{e.balance_label}</span>
          <span className="text-white font-medium font-mono">{formatUSDC(usdcBalance)} USDC</span>
        </div>
      )}

      <div className="card p-6 space-y-6">
        {/* Freelancer address */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">{e.form.freelancer_label}</label>
          <input type="text" value={freelancer} onChange={ev => setFreelancer(ev.target.value)}
            placeholder={e.form.freelancer_placeholder} className="input-field font-mono text-sm"/>
          {freelancer && !freelancer.startsWith("0x") && <p className="text-arc-danger text-xs mt-1">{e.form.freelancer_error_prefix}</p>}
          {freelancer && freelancer.length > 0 && freelancer.length !== 42 && <p className="text-arc-danger text-xs mt-1">{e.form.freelancer_error_length}</p>}
          {isSelf && <p className="text-arc-danger text-xs mt-1">{e.form.freelancer_error_self}</p>}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">{e.form.description_label}</label>
          <input type="text" value={description} onChange={ev => setDescription(ev.target.value)}
            placeholder={e.form.description_placeholder} className="input-field"/>
        </div>

        {/* Amount */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">{e.form.amount_label}</label>
          <div className="relative">
            <input type="number" value={amount} onChange={ev => setAmount(ev.target.value)}
              placeholder="100" min="0.01" step="0.01" className="input-field pr-16"/>
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-arc-muted text-sm">{e.form.amount_unit}</span>
          </div>
          {usdcBalance !== undefined && amountBigInt > 0n && usdcBalance < amountBigInt && (
            <p className="text-arc-danger text-xs mt-1">
              {e.form.insufficient.replace("{need}", amount).replace("{have}", formatUSDC(usdcBalance))}
            </p>
          )}
        </div>

        {/* Summary */}
        {amountBigInt > 0n && description && (
          <div className="bg-arc-surface-2 border border-arc-purple/20 rounded-xl p-4 space-y-2 text-sm animate-fade-in">
            <div className="flex justify-between">
              <span className="text-arc-muted">{e.success.job}</span>
              <span className="text-white truncate ml-4">{description}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-arc-muted">{e.success.amount}</span>
              <span className="text-white font-medium">{amount} USDC</span>
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="pt-2">
          {needsApprove ? (
            <button
              onClick={() => writeApprove({ address: USDC_ADDRESS, abi: ERC20_ABI, functionName: "approve", args: [ESCROW_CONTRACT_ADDRESS, amountBigInt] })}
              disabled={!isFormValid || approvePending || approveConfirming}
              className="w-full py-3.5 text-base font-semibold rounded-xl bg-arc-purple text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {approvePending || approveConfirming
                ? <span className="flex items-center justify-center gap-2"><Spinner/>{approvePending ? e.form.confirming_wallet : e.form.approving}</span>
                : e.form.approve_btn.replace("{amount}", amount || "0")}
            </button>
          ) : (
            <button
              onClick={() => writeCreate({ address: ESCROW_CONTRACT_ADDRESS, abi: ESCROW_ABI, functionName: "createJob", args: [freelancer as `0x${string}`, amountBigInt, description] })}
              disabled={!isFormValid || createPending || createConfirming}
              className="w-full py-3.5 text-base font-semibold rounded-xl bg-arc-purple text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {createPending || createConfirming
                ? <span className="flex items-center justify-center gap-2"><Spinner/>{createPending ? e.form.confirming_wallet : e.form.creating}</span>
                : e.form.create_btn}
            </button>
          )}
        </div>

        <p className="text-xs text-arc-muted text-center">{e.form.note}</p>
      </div>
    </div>
  );
}
