// User's receiving address (stored in localStorage)
export interface UserAddress {
  publicKey: string;
  savedAt: number;
}

// Payment request (generated, stored in localStorage history)
export interface PaymentRequest {
  id: string;
  recipientAddress: string;
  amount: string;
  memo: string;
  createdAt: number;
  shareableUrl: string;
}

// Incoming payment (from Horizon API)
export interface IncomingPayment {
  id: string;
  amount: string;
  assetCode: string;
  from: string;
  memo?: string;
  timestamp: number;
  status: 'confirmed';
}

// Horizon API response types
export interface HorizonPayment {
  id: string;
  amount: string;
  asset_type: string;
  asset_code?: string;
  asset_issuer?: string;
  from: string;
  to: string;
  created_at: string;
  transaction_hash: string;
}

export interface HorizonTransaction {
  id: string;
  memo?: string;
  memo_type?: string;
  created_at: string;
}