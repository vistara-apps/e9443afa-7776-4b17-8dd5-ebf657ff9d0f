// Authentication utilities for PitchBridge Base Mini App

import { MiniKit } from '@coinbase/minikit';

export interface AuthUser {
  userId: string;
  farcasterId?: string;
  address?: string;
  email?: string;
  name?: string;
}

export class AuthService {
  static async authenticateWithWallet(): Promise<AuthUser | null> {
    try {
      // This would integrate with Base Wallet/MiniKit authentication
      // For now, return a mock user - replace with actual MiniKit auth
      const mockUser: AuthUser = {
        userId: `user-${Date.now()}`,
        farcasterId: 'mock-farcaster-id',
        address: '0x1234567890123456789012345678901234567890',
        email: 'user@example.com',
        name: 'Demo User',
      };

      return mockUser;
    } catch (error) {
      console.error('Authentication failed:', error);
      return null;
    }
  }

  static async getCurrentUser(): Promise<AuthUser | null> {
    // In a real implementation, this would check for stored auth tokens
    // and validate them with the Base Wallet
    try {
      // Mock implementation - replace with actual token validation
      const storedUser = localStorage?.getItem('pitchbridge_user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  }

  static async logout(): Promise<void> {
    try {
      // Clear stored auth data
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem('pitchbridge_user');
      }
      // In a real implementation, this would also clear MiniKit session
    } catch (error) {
      console.error('Error during logout:', error);
    }
  }

  static isAuthenticated(): boolean {
    // Check if user is authenticated
    // In a real implementation, this would validate tokens with Base Wallet
    if (typeof localStorage !== 'undefined') {
      const user = localStorage.getItem('pitchbridge_user');
      return !!user;
    }
    return false;
  }
}

// Middleware function for protecting API routes
export async function requireAuth(request: Request): Promise<AuthUser | null> {
  try {
    // Extract auth token from headers
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null;
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // In a real implementation, validate the token with Base Wallet
    // For now, return a mock user
    const mockUser: AuthUser = {
      userId: 'user-123',
      farcasterId: 'mock-farcaster-id',
      address: '0x1234567890123456789012345678901234567890',
    };

    return mockUser;
  } catch (error) {
    console.error('Auth validation failed:', error);
    return null;
  }
}

