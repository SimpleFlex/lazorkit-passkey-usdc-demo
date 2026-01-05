"use client";

import { LazorkitProvider } from "@lazorkit/wallet";
import { LAZORKIT_CONFIG } from "@/src/lib/config";

type Props = {
  children: React.ReactNode;
};

export function LazorProvider({ children }: Props) {
  return (
    <LazorkitProvider
      rpcUrl={LAZORKIT_CONFIG.RPC_URL}
      portalUrl={LAZORKIT_CONFIG.PORTAL_URL}
      paymasterConfig={LAZORKIT_CONFIG.PAYMASTER}
    >
      {children}
    </LazorkitProvider>
  );
}
