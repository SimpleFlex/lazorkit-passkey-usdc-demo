"use client";

import { ConnectButton } from "@/src/components/ConnectButton";
import { WalletInfo } from "@/src/components/WalletInfo";
import { SendUSDC } from "@/src/components/SendUSDC";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 bg-gray-50 p-6">
      {/* Project Title */}
      <h1 className="text-4xl font-extrabold text-center text-black">
        Lazorkit Passkey + Gasless USDC Demo
      </h1>

      {/* Connect Wallet */}
      <ConnectButton />

      {/* Display Wallet Info */}
      <WalletInfo />

      {/* Gasless Transaction */}
      <SendUSDC />
    </main>
  );
}
