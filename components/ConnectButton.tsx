'use client';

import { User } from 'lucide-react';

export function ConnectButton() {
  // For now, just show a simple connect button without wallet functionality
  const isConnected = false;
  const displayName = 'Connect';

  if (isConnected) {
    return (
      <div className="flex items-center space-x-2 px-4 py-2 bg-blue-100 text-blue-600 rounded-lg">
        <User className="w-4 h-4" />
        <span className="text-sm font-medium">{displayName}</span>
      </div>
    );
  }

  return (
    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 text-sm">
      Connect Wallet
    </button>
  );
}
