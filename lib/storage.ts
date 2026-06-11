import { UserAddress, PaymentRequest } from './types';
import { STORAGE_KEYS } from './constants';

/**
 * Check if localStorage is available
 */
function isStorageAvailable(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

/**
 * Save user address to localStorage
 */
export function saveUserAddress(publicKey: string): UserAddress {
  const userAddress: UserAddress = {
    publicKey,
    savedAt: Date.now(),
  };

  if (isStorageAvailable()) {
    localStorage.setItem(STORAGE_KEYS.USER_ADDRESS, JSON.stringify(userAddress));
  }

  return userAddress;
}

/**
 * Load user address from localStorage
 */
export function loadUserAddress(): UserAddress | null {
  if (!isStorageAvailable()) {
    return null;
  }

  const stored = localStorage.getItem(STORAGE_KEYS.USER_ADDRESS);
  if (!stored) {
    return null;
  }

  try {
    return JSON.parse(stored) as UserAddress;
  } catch {
    return null;
  }
}

/**
 * Clear user address from localStorage
 */
export function clearUserAddress(): void {
  if (isStorageAvailable()) {
    localStorage.removeItem(STORAGE_KEYS.USER_ADDRESS);
  }
}

/**
 * Save payment request to history
 */
export function savePaymentRequest(request: PaymentRequest): void {
  if (!isStorageAvailable()) {
    return;
  }

  const existing = loadPaymentRequests();
  existing.unshift(request); // Add to beginning
  // Keep only last 50 requests
  const trimmed = existing.slice(0, 50);
  localStorage.setItem(STORAGE_KEYS.PAYMENT_REQUESTS, JSON.stringify(trimmed));
}

/**
 * Load payment request history
 */
export function loadPaymentRequests(): PaymentRequest[] {
  if (!isStorageAvailable()) {
    return [];
  }

  const stored = localStorage.getItem(STORAGE_KEYS.PAYMENT_REQUESTS);
  if (!stored) {
    return [];
  }

  try {
    return JSON.parse(stored) as PaymentRequest[];
  } catch {
    return [];
  }
}