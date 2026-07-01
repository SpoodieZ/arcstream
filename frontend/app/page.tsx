"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n/LanguageContext";

function GuideAccordion() {
  const { tr } = useLang();

  return (
    <div className="space-y-3">
      {tr.guide.steps.map((step, i) => (
        <details key={i} className="card group open:border-arc-cyan/30 transition-all">
          <summary className="flex items-center justify-between p-5 cursor-pointer list-none select-none">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-arc-surface-2 border border-arc-border flex items-center justify-center text-xs font-bold text-arc-cyan flex-shrink-0">
                {i + 1}
              </span>
              <span className="font-semibold text-white">{step.title}</span>
            </div>
            <svg
              className="w-4 h-4 text-arc-muted group-open:rotate-180 transition-transform flex-shrink-0"
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </summary>

          <div className="px-5 pb-5 pt-1 border-t border-arc-border space-y-3">
            <p className="text-sm text-arc-muted leading-relaxed">
              {"link" in step ? (
                <>
                  {step.body.split(step.link)[0]}
                  <a href={step.linkHref} target="_blank" rel="noopener noreferrer"
                    className="text-arc-cyan hover:underline">{step.link}</a>
                  {step.body.split(step.link)[1]}
                </>
              ) : step.body}
            </p>

            {"network" in step && (
              <div className="bg-arc-bg border border-arc-border rounded-xl p-4 font-mono text-xs space-y-2">
                {Object.entries(step.network).map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <span className="text-arc-muted capitalize">{k === "rpc" ? "RPC URL" : k === "chainId" ? "Chain ID" : k.charAt(0).toUpperCase() + k.slice(1)}</span>
                    <span className="text-white text-right break-all">{v}</span>
                  </div>
                ))}
              </div>
            )}

            {"warning" in step && (
              <p className="text-xs text-arc-warning bg-arc-warning/10 border border-arc-warning/20 rounded-lg px-3 py-2">
                {step.warning}
              </p>
            )}

            {"success" in step && (
              <p className="text-xs text-arc-success bg-arc-success/10 border border-arc-success/20 rounded-lg px-3 py-2">
                {step.success}
              </p>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}

export default function HomePage() {
  const { tr } = useLang();

  return (
    <div className="relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-arc-glow pointer-events-none" />

      {/* Hero */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-arc-surface border border-arc-cyan/30 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-arc-success animate-pulse-dot" />
          <span className="text-sm text-arc-muted">{tr.hero.badge}</span>
        </div>

        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-6 leading-none">
          {tr.hero.title1}
          <br />
          <span className="gradient-text">{tr.hero.title2}</span>
        </h1>

        <p className="text-lg sm:text-xl text-arc-muted max-w-2xl mx-auto mb-10 leading-relaxed">
          {tr.hero.description}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/create" className="btn-primary px-8 py-3.5 text-base inline-flex items-center justify-center gap-2">
            {tr.hero.cta_start}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <Link href="/dashboard" className="btn-outline px-8 py-3.5 text-base inline-flex items-center justify-center gap-2">
            {tr.hero.cta_dashboard}
          </Link>
        </div>

        <div className="mt-14 inline-flex items-center gap-6 bg-arc-surface border border-arc-border rounded-2xl px-8 py-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">$0.00001</div>
            <div className="text-xs text-arc-muted">{tr.hero.stat_min}</div>
          </div>
          <div className="w-px h-10 bg-arc-border" />
          <div className="text-center">
            <div className="text-2xl font-bold text-white">&lt; 1s</div>
            <div className="text-xs text-arc-muted">{tr.hero.stat_finality}</div>
          </div>
          <div className="w-px h-10 bg-arc-border" />
          <div className="text-center">
            <div className="text-2xl font-bold text-white">$0</div>
            <div className="text-xs text-arc-muted">{tr.hero.stat_gas}</div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-14">
          <p className="section-label mb-3">{tr.howItWorks.label}</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">{tr.howItWorks.title}</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {tr.howItWorks.steps.map((step, i) => (
            <div key={i} className="card p-6 relative overflow-hidden">
              <div className="absolute top-4 right-4 text-5xl font-bold text-arc-border/50 select-none">
                {step.number}
              </div>
              <div className="w-12 h-12 rounded-xl bg-arc-cyan/10 border border-arc-cyan/20 flex items-center justify-center text-arc-cyan mb-5">
                {i === 0 && <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" /></svg>}
                {i === 1 && <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
                {i === 2 && <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></svg>}
              </div>
              <h3 className="font-bold text-white text-lg mb-2">{step.title}</h3>
              <p className="text-arc-muted text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Use cases */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 pb-20">
        <div className="text-center mb-14">
          <p className="section-label mb-3">{tr.useCases.label}</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">{tr.useCases.title}</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tr.useCases.items.map((uc) => (
            <div key={uc.title} className="card card-hover p-5">
              <div className="text-3xl mb-4">{uc.emoji}</div>
              <h3 className="font-bold text-white mb-2">{uc.title}</h3>
              <p className="text-sm text-arc-muted leading-relaxed">{uc.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why ArcStream vs traditional */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 pb-20">
        <div className="text-center mb-14">
          <p className="section-label mb-3">{tr.compare.label}</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">{tr.compare.title}</h2>
          <p className="text-arc-muted mt-3 max-w-2xl mx-auto">{tr.compare.subtitle}</p>
        </div>

        <div className="card overflow-hidden">
          {/* Header row */}
          <div className="grid grid-cols-[1fr_1.4fr_1.4fr] sm:grid-cols-[0.8fr_1.6fr_1.6fr] bg-arc-surface-2 border-b border-arc-border">
            <div className="p-4 text-xs font-semibold text-arc-muted uppercase tracking-wider"></div>
            <div className="p-4 text-sm font-semibold text-arc-muted flex items-center gap-2">
              <span className="text-arc-danger">✕</span> {tr.compare.col_traditional}
            </div>
            <div className="p-4 text-sm font-semibold text-arc-cyan flex items-center gap-2">
              <span className="text-arc-success">✓</span> {tr.compare.col_arcstream}
            </div>
          </div>

          {/* Rows */}
          {tr.compare.rows.map((row, i) => (
            <div
              key={row.label}
              className={`grid grid-cols-[1fr_1.4fr_1.4fr] sm:grid-cols-[0.8fr_1.6fr_1.6fr] ${i !== tr.compare.rows.length - 1 ? "border-b border-arc-border" : ""}`}
            >
              <div className="p-4 text-sm font-semibold text-white flex items-center">{row.label}</div>
              <div className="p-4 text-sm text-arc-muted leading-relaxed border-l border-arc-border">{row.traditional}</div>
              <div className="p-4 text-sm text-white leading-relaxed border-l border-arc-border bg-arc-cyan/5">{row.arcstream}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 card border-arc-purple/20 p-6 text-center">
          <p className="text-arc-muted leading-relaxed max-w-3xl mx-auto">{tr.compare.takeaway}</p>
        </div>
      </section>

      {/* Payment modes */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 pb-20">
        <div className="text-center mb-14">
          <p className="section-label mb-3">{tr.modes.label}</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">{tr.modes.title}</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Stream card */}
          <div className="card p-7 space-y-5 border-arc-cyan/20 hover:border-arc-cyan/40 transition-all">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-arc-cyan/10 border border-arc-cyan/20 flex items-center justify-center text-2xl">💧</div>
              <span className="text-xs font-semibold text-arc-cyan bg-arc-cyan/10 border border-arc-cyan/20 px-3 py-1 rounded-full">{tr.modes.stream.badge}</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">{tr.modes.stream.title}</h3>
              <p className="text-arc-muted">{tr.modes.stream.tagline}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-arc-muted uppercase tracking-wider mb-2">✅ {tr.modes.stream.best_for}</p>
              <ul className="space-y-1.5">
                {tr.modes.stream.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-white">
                    <span className="w-1.5 h-1.5 rounded-full bg-arc-cyan flex-shrink-0"/>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-xs text-arc-muted border-t border-arc-border pt-4">❌ {tr.modes.stream.not_for}</p>
            <Link href="/create" className="btn-primary w-full py-3 text-sm text-center block">{tr.modes.stream.cta}</Link>
          </div>

          {/* Escrow card */}
          <div className="card p-7 space-y-5 border-arc-purple/20 hover:border-arc-purple/40 transition-all">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-arc-purple/10 border border-arc-purple/20 flex items-center justify-center text-2xl">🔒</div>
              <span className="text-xs font-semibold text-arc-purple bg-arc-purple/10 border border-arc-purple/20 px-3 py-1 rounded-full">{tr.modes.escrow.badge}</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">{tr.modes.escrow.title}</h3>
              <p className="text-arc-muted">{tr.modes.escrow.tagline}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-arc-muted uppercase tracking-wider mb-2">✅ {tr.modes.escrow.best_for}</p>
              <ul className="space-y-1.5">
                {tr.modes.escrow.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-white">
                    <span className="w-1.5 h-1.5 rounded-full bg-arc-purple flex-shrink-0"/>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-xs text-arc-muted border-t border-arc-border pt-4">❌ {tr.modes.escrow.not_for}</p>
            <Link href="/escrow/create" className="w-full py-3 text-sm text-center block font-semibold rounded-xl bg-arc-purple text-white hover:opacity-90 transition-all">{tr.modes.escrow.cta}</Link>
          </div>
        </div>
      </section>

      {/* Guide */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-10 pb-24">
        <div className="text-center mb-12">
          <p className="section-label mb-3">{tr.guide.label}</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">{tr.guide.title}</h2>
          <p className="text-arc-muted mt-3">{tr.guide.subtitle}</p>
        </div>
        <GuideAccordion />
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="card relative overflow-hidden p-10 sm:p-16 text-center">
          <div className="absolute inset-0 bg-arc-gradient opacity-5 pointer-events-none" />
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-arc-cyan/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-arc-purple/10 blur-3xl pointer-events-none" />
          <div className="relative">
            <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4">{tr.ctaSection.title}</h2>
            <p className="text-arc-muted text-lg mb-8 max-w-xl mx-auto">{tr.ctaSection.subtitle}</p>
            <Link href="/create" className="btn-primary px-10 py-4 text-lg inline-flex items-center gap-2">
              {tr.ctaSection.button}
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-arc-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-arc-muted">
            {tr.footer.built}{" "}
            <a href="https://arc.network" target="_blank" rel="noopener noreferrer"
              className="text-white hover:text-arc-cyan transition-colors">Arc Testnet</a>
            {" "}{tr.footer.by}
          </div>
          <div className="flex items-center gap-6 text-sm text-arc-muted">
            <a href="https://testnet.arcscan.app" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">ArcScan</a>
            <a href="https://docs.arc.io" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Docs</a>
            <a href="https://faucet.circle.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Faucet</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
