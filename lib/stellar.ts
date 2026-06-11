import { STELLAR_TESTNET_HORIZON, USDC_ASSET_CODE, USDC_ISSUER } from './constants';
import { IncomingPayment, HorizonPayment, HorizonTransaction } from './types';

/**
 * Generate a Stellar payment URI for QR codes and sharing
 */
export function generatePaymentUri(
  destination: string,
  amount: string,
  memo?: string
): string {
  const params = new URLSearchParams();
  params.set('destination', destination);
  params.set('amount', amount);
  params.set('asset', `${USDC_ASSET_CODE}:${USDC_ISSUER}`);

  if (memo) {
    params.set('memo', memo);
  }

  return `web+stellar:pay?${params.toString()}`;
}

/**
 * Fetch incoming payments for an address from Horizon API
 */
export async function fetchIncomingPayments(
  address: string
): Promise<IncomingPayment[]> {
  try {
    // Fetch payments for the account
    const paymentsUrl = `${STELLAR_TESTNET_HORIZON}/accounts/${address}/payments?limit=50&order=desc`;
    const paymentsResponse = await fetch(paymentsUrl);

    if (!paymentsResponse.ok) {
      if (paymentsResponse.status === 404) {
        // Account doesn't exist yet - no payments
        return [];
      }
      throw new Error(`Horizon API error: ${paymentsResponse.status}`);
    }

    const paymentsData = await paymentsResponse.json();
    const payments: HorizonPayment[] = paymentsData._embedded?.records || [];

    // Filter for incoming USDC payments only
    const usdcPayments = payments.filter(
      (p) =>
        p.to === address &&
        p.asset_type === 'credit_alphanum4' &&
        p.asset_code === USDC_ASSET_CODE &&
        p.asset_issuer === USDC_ISSUER
    );

    // Fetch transaction details for memo info
    const transactionHashes = [...new Set(usdcPayments.map((p) => p.transaction_hash))];
    const transactionPromises = transactionHashes.map((hash) =>
      fetch(`${STELLAR_TESTNET_HORIZON}/transactions/${hash}`).then((r) => r.json())
    );

    const transactions = await Promise.all(transactionPromises);
    const transactionMap = new Map(
      transactions.map((tx: HorizonTransaction) => [tx.id, tx])
    );

    // Map to our IncomingPayment format
    return usdcPayments.map((p) => {
      const tx = transactionMap.get(p.transaction_hash);
      return {
        id: p.transaction_hash,
        amount: p.amount,
        assetCode: USDC_ASSET_CODE,
        from: p.from,
        memo: tx?.memo_type === 'text' ? tx.memo : undefined,
        timestamp: new Date(p.created_at).getTime(),
        status: 'confirmed' as const,
      };
    });
  } catch (error) {
    console.error('Error fetching payments:', error);
    throw error;
  }
}

/**
 * Check if an address has a USDC trustline
 * (For display purposes - users need this to receive USDC)
 */
export async function hasUSDCTrustline(address: string): Promise<boolean> {
  try {
    const accountUrl = `${STELLAR_TESTNET_HORIZON}/accounts/${address}`;
    const response = await fetch(accountUrl);

    if (!response.ok) {
      return false;
    }

    const accountData = await response.json();
    const balances = accountData.balances || [];

    return balances.some(
      (b: { asset_code?: string; asset_issuer?: string }) =>
        b.asset_code === USDC_ASSET_CODE && b.asset_issuer === USDC_ISSUER
    );
  } catch {
    return false;
  }
}