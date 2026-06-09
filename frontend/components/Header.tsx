"use client";

import Link from "next/link";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { usePathname } from "next/navigation";
import { useLang } from "@/lib/i18n/LanguageContext";

export function Header() {
  const pathname = usePathname();
  const { lang, setLang, tr } = useLang();

  const links = [
    { href: "/",               label: tr.nav.home },
    { href: "/create",         label: tr.nav.stream,  accent: "cyan"   },
    { href: "/escrow/create",  label: tr.nav.escrow,  accent: "purple" },
    { href: "/dashboard",      label: tr.nav.dashboard },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-arc-border bg-arc-bg/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-arc-gradient flex items-center justify-center shadow-lg shadow-arc-cyan/20">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1L15 8L8 15L1 8L8 1Z" stroke="white" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
              <circle cx="8" cy="8" r="2" fill="white"/>
            </svg>
          </div>
          <span className="font-bold text-white text-lg tracking-tight">
            Arc<span className="text-arc-cyan">Stream</span>
          </span>
        </Link>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-1 flex-1 justify-center">
          {links.map((link) => {
            const active = isActive(link.href);
            const accentClass = link.accent === "purple"
              ? active ? "text-arc-purple bg-arc-surface border border-arc-border" : "text-arc-muted hover:text-arc-purple hover:bg-arc-surface/60"
              : link.accent === "cyan"
              ? active ? "text-arc-cyan bg-arc-surface border border-arc-border" : "text-arc-muted hover:text-arc-cyan hover:bg-arc-surface/60"
              : active ? "text-white bg-arc-surface border border-arc-border" : "text-arc-muted hover:text-white hover:bg-arc-surface/60";

            return (
              <Link key={link.href} href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${accentClass}`}>
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="flex items-center bg-arc-surface border border-arc-border rounded-lg p-0.5">
            {(["en", "vi"] as const).map(l => (
              <button key={l} onClick={() => setLang(l)}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${lang === l ? "bg-arc-surface-2 text-white" : "text-arc-muted hover:text-white"}`}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <ConnectButton chainStatus="icon" showBalance={false} accountStatus="address"/>
        </div>
      </div>
    </header>
  );
}
