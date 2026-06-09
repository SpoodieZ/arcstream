"use client";

import { RainbowKitProvider, darkTheme } from "@rainbow-me/rainbowkit";
import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { wagmiConfig } from "@/lib/wagmi";
import "@rainbow-me/rainbowkit/styles.css";
import { LanguageProvider, useLang } from "@/lib/i18n/LanguageContext";

const queryClient = new QueryClient();

// Inner component — reads lang AFTER LanguageProvider mounts
function RainbowKitWithLocale({ children }: { children: React.ReactNode }) {
  const { lang } = useLang();
  return (
    <RainbowKitProvider
      locale={lang}
      theme={darkTheme({
        accentColor: "#00CFFF",
        accentColorForeground: "#060C1A",
        borderRadius: "medium",
        overlayBlur: "small",
      })}
    >
      {children}
    </RainbowKitProvider>
  );
}

export function WalletProvider({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <LanguageProvider>
          <RainbowKitWithLocale>
            {children}
          </RainbowKitWithLocale>
        </LanguageProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
