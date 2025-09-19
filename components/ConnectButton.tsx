'use client';

import { useMiniKit } from '@coinbase/minikit';
import { useAuthenticate } from '@coinbase/onchainkit/minikit';
import { User } from 'lucide-react';

export function ConnectButton() {
  const { context } = useMiniKit();
  const { user } = useAuthenticate();

  // Use context for UI hints only
  const displayName = context?.user?.displayName ?? 'Connect';
  const isConnected = !!user;

  if (isConnected) {
    return (
      <div className="flex items-center space-x-2 px-4 py-2 bg-accent/10 text-accent rounded-lg">
        <User className="w-4 h-4" />
        <span className="text-sm font-medium">{displayName}</span>
      </div>
    );
  }

  return (
    <button className="btn-primary text-sm">
      Connect Wallet
    </button>
  );
}
