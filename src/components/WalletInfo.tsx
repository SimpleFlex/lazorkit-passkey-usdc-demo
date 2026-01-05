"use client";

import { useWallet } from "@lazorkit/wallet";

export function WalletInfo() {
  const { wallet, isConnected } = useWallet();

  if (!isConnected || !wallet) return null;

  return (
    <div className="mt-4 p-4 border border-gray-300 rounded w-80 text-center bg-white shadow-sm">
      <p className="text-sm text-gray-700">
        <strong>Smart Wallet Address:</strong>
        <br />
        {wallet.smartWallet}
      </p>
    </div>
  );
}
