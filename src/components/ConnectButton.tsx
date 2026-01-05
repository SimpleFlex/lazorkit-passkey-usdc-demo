"use client";

import { useWallet } from "@lazorkit/wallet";

export function ConnectButton() {
  const { connect, disconnect, isConnected, isConnecting, wallet } =
    useWallet();

  if (isConnected && wallet) {
    return (
      <button
        onClick={() => disconnect()}
        className="px-6 py-3 bg-red-500 text-white font-semibold rounded hover:bg-red-600 transition"
      >
        Disconnect ({wallet.smartWallet.slice(0, 6)}…)
      </button>
    );
  }

  return (
    <button
      onClick={() => connect({ feeMode: "paymaster" })}
      disabled={isConnecting}
      className="px-6 py-3 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition"
    >
      {isConnecting ? "Connecting…" : "Continue with Passkey"}
    </button>
  );
}
