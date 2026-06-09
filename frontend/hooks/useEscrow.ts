"use client";

import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { ESCROW_ABI } from "@/lib/escrowAbi";
import { ESCROW_CONTRACT_ADDRESS } from "@/lib/constants";

export const EscrowStatus = { Active: 0, Released: 1, Refunded: 2 } as const;

export interface JobData {
  client:      `0x${string}`;
  freelancer:  `0x${string}`;
  amount:      bigint;
  description: string;
  status:      number;
  createdAt:   bigint;
}

export function useJobData(jobId: bigint) {
  const { data, refetch, isLoading } = useReadContract({
    address: ESCROW_CONTRACT_ADDRESS,
    abi: ESCROW_ABI,
    functionName: "jobs",
    args: [jobId],
  });

  const job: JobData | null = data
    ? { client: data[0], freelancer: data[1], amount: data[2], description: data[3], status: data[4], createdAt: data[5] }
    : null;

  return { job, refetch, isLoading };
}

export function useClientJobs(address?: `0x${string}`) {
  return useReadContract({
    address: ESCROW_CONTRACT_ADDRESS,
    abi: ESCROW_ABI,
    functionName: "getClientJobs",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  });
}

export function useFreelancerJobs(address?: `0x${string}`) {
  return useReadContract({
    address: ESCROW_CONTRACT_ADDRESS,
    abi: ESCROW_ABI,
    functionName: "getFreelancerJobs",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  });
}

export function useReleasePayment() {
  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const release = (jobId: bigint) =>
    writeContract({ address: ESCROW_CONTRACT_ADDRESS, abi: ESCROW_ABI, functionName: "release", args: [jobId] });

  return { release, isPending, isConfirming, isSuccess, hash };
}

export function useRefundPayment() {
  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const refund = (jobId: bigint) =>
    writeContract({ address: ESCROW_CONTRACT_ADDRESS, abi: ESCROW_ABI, functionName: "refund", args: [jobId] });

  return { refund, isPending, isConfirming, isSuccess, hash };
}
