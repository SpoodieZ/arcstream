"use client";

import { useEffect, useState } from "react";
import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { STREAM_ABI, ERC20_ABI } from "@/lib/abi";
import { STREAM_CONTRACT_ADDRESS, USDC_ADDRESS } from "@/lib/constants";

export interface StreamData {
  sender: `0x${string}`;
  recipient: `0x${string}`;
  deposit: bigint;
  ratePerSecond: bigint;
  startTime: bigint;
  stopTime: bigint;
  withdrawn: bigint;
  isActive: boolean;
}

export function useStreamData(streamId: bigint) {
  const { data, refetch, isLoading } = useReadContract({
    address: STREAM_CONTRACT_ADDRESS,
    abi: STREAM_ABI,
    functionName: "streams",
    args: [streamId],
  });

  const stream: StreamData | null = data
    ? {
        sender: data[0],
        recipient: data[1],
        deposit: data[2],
        ratePerSecond: data[3],
        startTime: data[4],
        stopTime: data[5],
        withdrawn: data[6],
        isActive: data[7],
      }
    : null;

  return { stream, refetch, isLoading };
}

export function useLiveBalance(stream: StreamData | null): bigint {
  const [balance, setBalance] = useState(0n);

  useEffect(() => {
    if (!stream || !stream.isActive) {
      setBalance(0n);
      return;
    }

    const calc = () => {
      const now = BigInt(Math.floor(Date.now() / 1000));
      const effectiveTime = now >= stream.stopTime ? stream.stopTime : now;
      const elapsed = effectiveTime - stream.startTime;
      const earned = elapsed * stream.ratePerSecond;
      const bal = earned > stream.withdrawn ? earned - stream.withdrawn : 0n;
      setBalance(bal);
    };

    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [stream]);

  return balance;
}

export function useSenderStreams(address?: `0x${string}`) {
  return useReadContract({
    address: STREAM_CONTRACT_ADDRESS,
    abi: STREAM_ABI,
    functionName: "getSenderStreams",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  });
}

export function useRecipientStreams(address?: `0x${string}`) {
  return useReadContract({
    address: STREAM_CONTRACT_ADDRESS,
    abi: STREAM_ABI,
    functionName: "getRecipientStreams",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  });
}

export function useUSDCBalance(address?: `0x${string}`) {
  return useReadContract({
    address: USDC_ADDRESS,
    abi: ERC20_ABI,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  });
}

export function useUSDCAllowance(owner?: `0x${string}`, spender?: `0x${string}`) {
  const effectiveSpender = spender ?? STREAM_CONTRACT_ADDRESS;
  return useReadContract({
    address: USDC_ADDRESS,
    abi: ERC20_ABI,
    functionName: "allowance",
    args: owner ? [owner, effectiveSpender] : undefined,
    query: { enabled: !!owner },
  });
}

export function useWithdraw() {
  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const withdraw = (streamId: bigint) => {
    writeContract({
      address: STREAM_CONTRACT_ADDRESS,
      abi: STREAM_ABI,
      functionName: "withdraw",
      args: [streamId],
    });
  };

  return { withdraw, isPending, isConfirming, isSuccess, hash };
}

export function useCancelStream() {
  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const cancelStream = (streamId: bigint) => {
    writeContract({
      address: STREAM_CONTRACT_ADDRESS,
      abi: STREAM_ABI,
      functionName: "cancelStream",
      args: [streamId],
    });
  };

  return { cancelStream, isPending, isConfirming, isSuccess, hash };
}
