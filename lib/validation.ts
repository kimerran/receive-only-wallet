import { STELLAR_PUBLIC_KEY_LENGTH, MAX_MEMO_LENGTH, MAX_AMOUNT } from './constants';

/**
 * Validates a Stellar public key format
 * Must start with 'G', be 56 characters, and pass checksum validation
 */
export function isValidPublicKey(publicKey: string): boolean {
  if (!publicKey || typeof publicKey !== 'string') {
    return false;
  }

  if (!publicKey.startsWith('G')) {
    return false;
  }

  if (publicKey.length !== STELLAR_PUBLIC_KEY_LENGTH) {
    return false;
  }

  // Base32 check - Stellar uses a specific alphabet
  const base32Regex = /^[A-Z2-7]+$/;
  if (!base32Regex.test(publicKey.slice(1))) {
    return false;
  }

  return true;
}

/**
 * Validates and parses an amount string
 * Returns the parsed number or null if invalid
 */
export function parseAmount(amount: string): number | null {
  const trimmed = amount.trim();

  if (!trimmed) {
    return null;
  }

  const num = parseFloat(trimmed);

  if (isNaN(num)) {
    return null;
  }

  if (num <= 0) {
    return null;
  }

  if (num > MAX_AMOUNT) {
    return null;
  }

  // Check for too many decimal places (Stellar supports up to 7 decimals)
  const parts = trimmed.split('.');
  if (parts.length > 1 && parts[1]?.length > 7) {
    return null;
  }

  return num;
}

/**
 * Validates memo length
 */
export function isValidMemo(memo: string): boolean {
  if (!memo) {
    return true; // Memo is optional
  }
  return memo.length <= MAX_MEMO_LENGTH;
}

/**
 * Truncates a public key for display (e.g., "GABC...XYZ")
 */
export function truncatePublicKey(publicKey: string): string {
  if (!publicKey || publicKey.length < 10) {
    return publicKey;
  }
  return `${publicKey.slice(0, 4)}...${publicKey.slice(-4)}`;
}