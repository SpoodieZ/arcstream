"use client";

import { useEffect } from "react";
import { useAccount } from "wagmi";
import { useLang } from "@/lib/i18n/LanguageContext";
import { useStreamData, useLiveBalance, useWithdraw, useCancelStream } from "@/hooks/useStream";
import { formatUSDC, formatUSDCLive, formatAddress, formatTimestamp, ratePerSecondToPerDay, progressPercent } from "@/lib/format";
import { EXPLORER_URL } from "@/lib/constants";

interface StreamCardProps {
  streamId: bigint;
  onUpdate?: () => void;
}

export function StreamCard({ streamId, onUpdate }: StreamCardProps) {
  const { address } = useAccount();
  const { tr } = useLang();
  const sc = tr.streamCard;

  const { stream, refetch } = useStreamData(streamId);
  const liveBalance = useLiveBalance(stream);
  const { withdraw, isPending: withdrawPending, isSuccess: withdrawSuccess } = useWithdraw();
  const { cancelStream, isPending: cancelPending, isSuccess: cancelSuccess } = useCancelStream();

  useEffect(() => {
    if (withdrawSuccess || cancelSuccess) {
      refetch();
      onUpdate?.();
    }
  }, [withdrawSuccess, cancelSuccess]);

  if (!stream) {
    return (
      <div className="card p-5 animate-pulse">
        <div className="h-4 bg-arc-surface-2 rounded w-3/4 mb-3" />
        <div className="h-4 bg-arc-surface-2 rounded w-1/2" />
      </div>
    );
  }

  const isRecipient = address?.toLowerCase() === stream.recipient.toLowerCase();
  const isSender = address?.toLowerCase() === stream.sender.toLowerCase();
  const progress = progressPercent(stream.startTime, stream.stopTime);
  const dailyRate = ratePerSecondToPerDay(stream.ratePerSecond);
  const isExpired = BigInt(Math.floor(Date.now() / 1000)) >= stream.stopTime;

  return (
    <div className="card card-hover p-5 space-y-4 animate-slide-up">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            {stream.isActive && !isExpired ? (
              <span className="flex items-center gap-1.5 text-xs font-medium text-arc-success">
                <span className="w-2 h-2 rounded-full bg-arc-success animate-pulse-dot" />
                {sc.status_live}
              </span>
            ) : isExpired || !stream.isActive ? (
              <span className="text-xs font-medium text-arc-muted bg-arc-surface-2 px-2 py-0.5 rounded-full">
                {stream.isActive ? sc.status_completed : sc.status_cancelled}
              </span>
            ) : null}
            <span className="text-xs text-arc-muted">#{streamId.toString()}</span>
          </div>

          <div className="text-sm text-arc-muted">
            {isRecipient ? (
              <>{sc.from}{" "}
                <a href={`${EXPLORER_URL}/address/${stream.sender}`} target="_blank" rel="noopener noreferrer"
                  className="text-arc-cyan hover:underline">{formatAddress(stream.sender)}</a>
              </>
            ) : (
              <>{sc.to}{" "}
                <a href={`${EXPLORER_URL}/address/${stream.recipient}`} target="_blank" rel="noopener noreferrer"
                  className="text-arc-cyan hover:underline">{formatAddress(stream.recipient)}</a>
              </>
            )}
          </div>
        </div>

        <div className="text-right">
          <div className="text-lg font-bold text-white font-mono">{formatUSDC(stream.deposit)}</div>
          <div className="text-xs text-arc-muted">{sc.total}</div>
        </div>
      </div>

      {/* Live balance for recipient */}
      {isRecipient && stream.isActive && (
        <div className="bg-arc-surface-2 border border-arc-cyan/20 rounded-xl p-4">
          <div className="text-xs text-arc-muted mb-1">{sc.available}</div>
          <div className="text-2xl font-bold font-mono text-arc-cyan">
            {formatUSDCLive(liveBalance)}
            <span className="text-sm font-normal text-arc-muted ml-1">USDC</span>
          </div>
          <div className="text-xs text-arc-muted mt-1">{dailyRate.toFixed(2)} {sc.per_day}</div>
        </div>
      )}

      {/* Sender stats */}
      {isSender && stream.isActive && (
        <div className="bg-arc-surface-2 rounded-xl p-4 space-y-1.5">
          <div className="flex justify-between text-sm">
            <span className="text-arc-muted">{sc.streaming_at}</span>
            <span className="text-white font-medium">{dailyRate.toFixed(2)} {sc.per_day}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-arc-muted">{sc.streamed}</span>
            <span className="text-white font-medium">{formatUSDC(stream.withdrawn + liveBalance)} USDC</span>
          </div>
        </div>
      )}

      {/* Progress */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-arc-muted">
          <span>{formatTimestamp(stream.startTime)}</span>
          <span>{progress}%</span>
          <span>{formatTimestamp(stream.stopTime)}</span>
        </div>
        <div className="h-1.5 bg-arc-surface-2 rounded-full overflow-hidden">
          <div className="h-full rounded-full bg-arc-gradient transition-all duration-1000" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Actions */}
      {stream.isActive && !isExpired && (
        <div className="flex gap-2">
          {isRecipient && liveBalance > 0n && (
            <button
              onClick={() => withdraw(streamId)}
              disabled={withdrawPending}
              className="flex-1 py-2.5 px-4 bg-arc-cyan text-arc-bg font-semibold text-sm rounded-lg hover:opacity-90 disabled:opacity-50 transition-all"
            >
              {withdrawPending ? sc.withdrawing : sc.withdraw_btn}
            </button>
          )}
          {isSender && (
            <button
              onClick={() => cancelStream(streamId)}
              disabled={cancelPending}
              className="flex-1 py-2.5 px-4 border border-arc-danger/50 text-arc-danger font-semibold text-sm rounded-lg hover:bg-arc-danger/10 disabled:opacity-50 transition-all"
            >
              {cancelPending ? sc.cancelling : sc.cancel_btn}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
