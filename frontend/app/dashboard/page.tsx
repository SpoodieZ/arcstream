"use client";

import { useState } from "react";
import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import Link from "next/link";
import { useLang } from "@/lib/i18n/LanguageContext";
import { useSenderStreams, useRecipientStreams } from "@/hooks/useStream";
import { useClientJobs, useFreelancerJobs } from "@/hooks/useEscrow";
import { StreamCard } from "@/components/StreamCard";
import { EscrowCard } from "@/components/EscrowCard";

type Mode = "stream" | "escrow";
type StreamTab = "sending" | "receiving";
type EscrowTab = "client" | "freelancer";

function EmptyState({ msg, sub, cta, href }: { msg: string; sub: string; cta?: string; href?: string }) {
  return (
    <div className="text-center py-16 space-y-4">
      <div className="w-14 h-14 rounded-2xl bg-arc-surface-2 border border-arc-border flex items-center justify-center mx-auto">
        <svg className="w-7 h-7 text-arc-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/>
        </svg>
      </div>
      <div>
        <h3 className="text-white font-semibold text-lg">{msg}</h3>
        <p className="text-arc-muted text-sm mt-1">{sub}</p>
      </div>
      {cta && href && <Link href={href} className="btn-primary px-6 py-2.5 text-sm inline-block">{cta}</Link>}
    </div>
  );
}

export default function DashboardPage() {
  const { address, isConnected } = useAccount();
  const { tr } = useLang();
  const d = tr.dashboard;

  const [mode, setMode]             = useState<Mode>("stream");
  const [streamTab, setStreamTab]   = useState<StreamTab>("sending");
  const [escrowTab, setEscrowTab]   = useState<EscrowTab>("client");
  const [refreshKey, setRefreshKey] = useState(0);

  const { data: senderIds,     refetch: rS1 } = useSenderStreams(address);
  const { data: recipientIds,  refetch: rS2 } = useRecipientStreams(address);
  const { data: clientIds,     refetch: rE1 } = useClientJobs(address);
  const { data: freelancerIds, refetch: rE2 } = useFreelancerJobs(address);

  const handleUpdate = () => { setRefreshKey(k => k + 1); rS1(); rS2(); rE1(); rE2(); };

  if (!isConnected) return (
    <div className="max-w-lg mx-auto px-4 pt-20 text-center">
      <div className="card p-12 space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-arc-cyan/10 border border-arc-cyan/20 flex items-center justify-center mx-auto">
          <svg className="w-8 h-8 text-arc-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 10h16M4 14h16M4 18h16"/>
          </svg>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">{d.connect_title}</h2>
          <p className="text-arc-muted">{d.connect_subtitle}</p>
        </div>
        <div className="flex justify-center"><ConnectButton /></div>
      </div>
    </div>
  );

  const sendingIds    = senderIds     ? [...senderIds].reverse()     : [];
  const receivingIds  = recipientIds  ? [...recipientIds].reverse()  : [];
  const asClientIds   = clientIds     ? [...clientIds].reverse()     : [];
  const asFreelancerIds = freelancerIds ? [...freelancerIds].reverse() : [];

  return (
    <div className="max-w-3xl mx-auto px-4 pt-12 pb-20 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <p className="section-label mb-2">{d.label}</p>
          <h1 className="text-3xl font-bold text-white">{d.title}</h1>
          <p className="text-arc-muted mt-1 text-sm font-mono">{address?.slice(0,6)}...{address?.slice(-4)}</p>
        </div>
        <div className="flex gap-2">
          <Link href="/create" className="btn-outline px-4 py-2.5 text-sm hidden sm:block">{d.new_stream}</Link>
          <Link href="/escrow/create" className="px-4 py-2.5 text-sm font-semibold rounded-xl bg-arc-purple text-white hover:opacity-90 transition-all">{d.new_escrow}</Link>
        </div>
      </div>

      {/* Mode toggle */}
      <div className="flex gap-1 bg-arc-surface border border-arc-border rounded-xl p-1 mb-4">
        <button onClick={() => setMode("stream")}
          className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${mode === "stream" ? "bg-arc-surface-2 text-white border border-arc-border" : "text-arc-muted hover:text-white"}`}>
          <span className="w-2 h-2 rounded-full bg-arc-cyan"/>
          {d.mode_stream}
          {(sendingIds.length + receivingIds.length) > 0 && (
            <span className="bg-arc-cyan/20 text-arc-cyan text-xs px-1.5 py-0.5 rounded-full">{sendingIds.length + receivingIds.length}</span>
          )}
        </button>
        <button onClick={() => setMode("escrow")}
          className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${mode === "escrow" ? "bg-arc-surface-2 text-white border border-arc-border" : "text-arc-muted hover:text-white"}`}>
          <span className="w-2 h-2 rounded-full bg-arc-purple"/>
          {d.mode_escrow}
          {(asClientIds.length + asFreelancerIds.length) > 0 && (
            <span className="bg-arc-purple/20 text-arc-purple text-xs px-1.5 py-0.5 rounded-full">{asClientIds.length + asFreelancerIds.length}</span>
          )}
        </button>
      </div>

      {/* Stream tabs */}
      {mode === "stream" && (
        <>
          <div className="flex gap-1 bg-arc-surface/50 border border-arc-border rounded-xl p-1 mb-6">
            {([["sending", d.tab_sending, sendingIds.length], ["receiving", d.tab_receiving, receivingIds.length]] as const).map(([tab, label, count]) => (
              <button key={tab} onClick={() => setStreamTab(tab as StreamTab)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${streamTab === tab ? "bg-arc-surface-2 text-white border border-arc-border" : "text-arc-muted hover:text-white"}`}>
                {label}
                {count > 0 && <span className="bg-arc-cyan/20 text-arc-cyan text-xs px-1.5 py-0.5 rounded-full">{count}</span>}
              </button>
            ))}
          </div>
          <div className="space-y-4" key={`stream-${refreshKey}`}>
            {streamTab === "sending" && (
              sendingIds.length === 0
                ? <EmptyState msg={d.empty_sending_title} sub={d.empty_sending_desc} cta={d.create_stream_btn} href="/create"/>
                : sendingIds.map(id => <StreamCard key={id.toString()} streamId={id} onUpdate={handleUpdate}/>)
            )}
            {streamTab === "receiving" && (
              receivingIds.length === 0
                ? <EmptyState msg={d.empty_receiving_title} sub={d.empty_receiving_desc}/>
                : receivingIds.map(id => <StreamCard key={id.toString()} streamId={id} onUpdate={handleUpdate}/>)
            )}
          </div>
        </>
      )}

      {/* Escrow tabs */}
      {mode === "escrow" && (
        <>
          <div className="flex gap-1 bg-arc-surface/50 border border-arc-border rounded-xl p-1 mb-6">
            {([["client", d.tab_as_client, asClientIds.length], ["freelancer", d.tab_as_freelancer, asFreelancerIds.length]] as const).map(([tab, label, count]) => (
              <button key={tab} onClick={() => setEscrowTab(tab as EscrowTab)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${escrowTab === tab ? "bg-arc-surface-2 text-white border border-arc-border" : "text-arc-muted hover:text-white"}`}>
                {label}
                {count > 0 && <span className="bg-arc-purple/20 text-arc-purple text-xs px-1.5 py-0.5 rounded-full">{count}</span>}
              </button>
            ))}
          </div>
          <div className="space-y-4" key={`escrow-${refreshKey}`}>
            {escrowTab === "client" && (
              asClientIds.length === 0
                ? <EmptyState msg={d.empty_client_title} sub={d.empty_client_desc} cta={d.create_escrow_btn} href="/escrow/create"/>
                : asClientIds.map(id => <EscrowCard key={id.toString()} jobId={id} onUpdate={handleUpdate}/>)
            )}
            {escrowTab === "freelancer" && (
              asFreelancerIds.length === 0
                ? <EmptyState msg={d.empty_freelancer_title} sub={d.empty_freelancer_desc}/>
                : asFreelancerIds.map(id => <EscrowCard key={id.toString()} jobId={id} onUpdate={handleUpdate}/>)
            )}
          </div>
        </>
      )}
    </div>
  );
}
