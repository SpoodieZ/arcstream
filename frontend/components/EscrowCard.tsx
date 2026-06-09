"use client";

import { useEffect } from "react";
import { useAccount } from "wagmi";
import { useLang } from "@/lib/i18n/LanguageContext";
import { useJobData, useReleasePayment, useRefundPayment, EscrowStatus } from "@/hooks/useEscrow";
import { formatUSDC, formatAddress, formatTimestamp } from "@/lib/format";
import { EXPLORER_URL } from "@/lib/constants";

interface EscrowCardProps {
  jobId: bigint;
  onUpdate?: () => void;
}

export function EscrowCard({ jobId, onUpdate }: EscrowCardProps) {
  const { address } = useAccount();
  const { tr } = useLang();
  const ec = tr.escrowCard;

  const { job, refetch } = useJobData(jobId);
  const { release, isPending: releasePending, isSuccess: releaseSuccess } = useReleasePayment();
  const { refund,  isPending: refundPending,  isSuccess: refundSuccess  } = useRefundPayment();

  useEffect(() => {
    if (releaseSuccess || refundSuccess) { refetch(); onUpdate?.(); }
  }, [releaseSuccess, refundSuccess]);

  if (!job) {
    return (
      <div className="card p-5 animate-pulse">
        <div className="h-4 bg-arc-surface-2 rounded w-3/4 mb-3" />
        <div className="h-4 bg-arc-surface-2 rounded w-1/2" />
      </div>
    );
  }

  const isClient     = address?.toLowerCase() === job.client.toLowerCase();
  const isFreelancer = address?.toLowerCase() === job.freelancer.toLowerCase();
  const isActive     = job.status === EscrowStatus.Active;

  const statusConfig = {
    [EscrowStatus.Active]:   { label: ec.status_active,   cls: "text-arc-cyan bg-arc-cyan/10 border-arc-cyan/20" },
    [EscrowStatus.Released]: { label: ec.status_released, cls: "text-arc-success bg-arc-success/10 border-arc-success/20" },
    [EscrowStatus.Refunded]: { label: ec.status_refunded, cls: "text-arc-muted bg-arc-surface-2 border-arc-border" },
  }[job.status] ?? { label: "Unknown", cls: "" };

  return (
    <div className="card card-hover p-5 space-y-4 animate-slide-up">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${statusConfig.cls}`}>
              {statusConfig.label}
            </span>
            <span className="text-xs text-arc-muted">#{jobId.toString()}</span>
          </div>
          <p className="text-white font-medium truncate">{job.description}</p>
          <div className="text-sm text-arc-muted mt-1">
            {isClient ? (
              <>{ec.freelancer}{" "}
                <a href={`${EXPLORER_URL}/address/${job.freelancer}`} target="_blank" rel="noopener noreferrer"
                  className="text-arc-cyan hover:underline font-mono">{formatAddress(job.freelancer)}</a>
              </>
            ) : (
              <>{ec.client}{" "}
                <a href={`${EXPLORER_URL}/address/${job.client}`} target="_blank" rel="noopener noreferrer"
                  className="text-arc-cyan hover:underline font-mono">{formatAddress(job.client)}</a>
              </>
            )}
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <div className="text-xl font-bold text-white font-mono">{formatUSDC(job.amount)}</div>
          <div className="text-xs text-arc-muted">USDC</div>
        </div>
      </div>

      {/* Info */}
      <div className="bg-arc-surface-2 rounded-xl p-4 space-y-1.5 text-sm">
        <div className="flex justify-between">
          <span className="text-arc-muted">{ec.created}</span>
          <span className="text-white">{formatTimestamp(job.createdAt)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-arc-muted">{ec.locked}</span>
          <span className="text-white font-mono">{formatUSDC(job.amount)} USDC</span>
        </div>
      </div>

      {/* Guide for freelancer */}
      {isFreelancer && isActive && (
        <div className="bg-arc-cyan/5 border border-arc-cyan/20 rounded-xl px-4 py-3 text-sm text-arc-muted">
          {ec.freelancer_note}
        </div>
      )}

      {/* Actions — client only */}
      {isClient && isActive && (
        <div className="flex gap-2">
          <button
            onClick={() => release(jobId)}
            disabled={releasePending || (releasePending)}
            className="flex-1 py-2.5 px-4 bg-arc-success text-arc-bg font-semibold text-sm rounded-lg hover:opacity-90 disabled:opacity-50 transition-all"
          >
            {releasePending ? ec.releasing : ec.release_btn}
          </button>
          <button
            onClick={() => refund(jobId)}
            disabled={refundPending}
            className="flex-1 py-2.5 px-4 border border-arc-danger/50 text-arc-danger font-semibold text-sm rounded-lg hover:bg-arc-danger/10 disabled:opacity-50 transition-all"
          >
            {refundPending ? ec.refunding : ec.refund_btn}
          </button>
        </div>
      )}

      {/* Released state */}
      {job.status === EscrowStatus.Released && (
        <div className="text-center text-sm text-arc-success">✓ {ec.released_note}</div>
      )}
    </div>
  );
}
