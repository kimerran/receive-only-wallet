// Stellar Testnet configuration
export const STELLAR_TESTNET_HORIZON = 'https://horizon-testnet.stellar.org';

// USDC on Testnet (Circle issuer)
export const USDC_ASSET_CODE = 'USDC';
export const USDC_ISSUER = 'GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5';

// Validation limits
export const MAX_MEMO_LENGTH = 28;
export const STELLAR_PUBLIC_KEY_LENGTH = 56;
export const MAX_AMOUNT = 1000000; // Reasonable max for demo

// Local storage keys
export const STORAGE_KEYS = {
  USER_ADDRESS: 'stellar_payment_user_address',
  PAYMENT_REQUESTS: 'stellar_payment_requests',
} as const;