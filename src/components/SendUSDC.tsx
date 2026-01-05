"use client";

import { useWallet } from "@lazorkit/wallet";
import { SystemProgram, PublicKey, LAMPORTS_PER_SOL } from "@solana/web3.js";

export function SendUSDC() {
  const { signAndSendTransaction, smartWalletPubkey } = useWallet();

  const handleSend = async () => {
    if (!smartWalletPubkey) {
      alert("Connect your wallet first!");
      return;
    }

    const recipient = new PublicKey("RECIPIENT_ADDRESS_HERE"); // Replace with actual recipient

    const instruction = SystemProgram.transfer({
      fromPubkey: smartWalletPubkey,
      toPubkey: recipient,
      lamports: 0.01 * LAMPORTS_PER_SOL,
    });

    try {
      const signature = await signAndSendTransaction({
        instructions: [instruction],
        transactionOptions: {
          feeToken: "USDC", // Gasless
          computeUnitLimit: 500_000,
          clusterSimulation: "devnet",
        },
      });
      console.log("Transaction confirmed:", signature);
      alert("Transaction sent successfully!");
    } catch (error) {
      console.error("Transaction failed:", error);
      alert("Transaction failed. Check console.");
    }
  };

  return (
    <button
      onClick={handleSend}
      className="px-6 py-3 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition"
    >
      Send Gasless Transaction
    </button>
  );
}
