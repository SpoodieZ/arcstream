import type { Metadata } from "next";
import "./globals.css";
import { WalletProvider } from "@/components/WalletProvider";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "ArcStream — USDC Salary Streaming on Arc",
  description:
    "Stream USDC payments in real-time. Pay as you earn, withdraw anytime. Built on Arc Testnet.",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💧</text></svg>",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <WalletProvider>
          <Header />
          <main className="pt-16 min-h-screen">{children}</main>
        </WalletProvider>
      </body>
    </html>
  );
}
