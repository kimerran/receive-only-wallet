# Stellar Payment App - Design Specification

**Date:** 2026-06-11
**Type:** Payment App (Receive-only, Remittance Use Case)
**Framework:** Next.js 14+ App Router
**Network:** Stellar Testnet
**Asset:** USDC on Stellar

## Overview

A Philippines-focused remittance app that allows individuals to receive USDC payments from family abroad. The app is view-only (no wallet integration) and focuses on a clean payment flow: user intent, payment action, transaction confirmation, and result display.

**Core user flow:**
1. User enters their Stellar public key
2. User creates payment requests (QR code + shareable link)
3. User views incoming payments to their address

## Architecture

**App type:** Next.js 14+ App Router (static export for simple hosting)

**Pages:**
1. **Landing page (`/`)** — Brief intro + "Get Started" button
2. **Receive page (`/receive`)** — Main app with:
   - Public key input (if not set)
   - Payment request generator
   - Incoming payments viewer

**Data flow:**
```
User enters public key
       ↓
[localStorage] ← Stores address for return visits
       ↓
User creates payment request (amount + optional memo)
       ↓
[QR code + shareable link generated]
       ↓
Sender scans link → Sends USDC on Stellar
       ↓
[Horizon API] ← User views incoming transactions to their address
```

**No backend required** — Pure frontend queries Horizon API directly.

## Components

### `PublicKeyInput`
- Form for entering/displaying Stellar public key
- Validates G-prefix format (56 chars, valid checksum)
- Shows truncated address when set
- "Change address" option

### `PaymentRequestForm`
- Create payment requests
- Amount input (USDC)
- Optional memo field (max 28 chars)
- Generates QR code + copyable link
- "Clear form" after generation

### `PaymentRequestDisplay`
- Shows generated request
- Large QR code (scannable)
- Shareable URL
- "Copy link" button

### `IncomingPaymentsList`
- Fetches from Horizon API
- Shows: date, amount, sender address, memo
- "Refresh" button
- Empty state for no transactions

### `Layout`
- Consistent page wrapper
- Header with app name
- Philippines-friendly branding

**State management:** React useState + localStorage (no external state library)

## Data Models

```typescript
// User's receiving address (stored in localStorage)
interface UserAddress {
  publicKey: string;  // G-... format
  savedAt: number;    // timestamp
}

// Payment request (generated, stored in localStorage history)
interface PaymentRequest {
  id: string;
  recipientAddress: string;
  amount: string;      // USDC amount
  memo: string;        // optional
  createdAt: number;
  shareableUrl: string;
}

// Incoming payment (from Horizon API)
interface IncomingPayment {
  id: string;          // transaction hash
  amount: string;
  assetCode: string;   // "USDC"
  from: string;        // sender address
  memo?: string;
  timestamp: number;
  status: 'confirmed'; // all Horizon transactions are confirmed
}
```

## Stellar Integration

- **SDK:** `@stellar/stellar-sdk` v14
- **API:** `rpc.Server` for Testnet Horizon endpoint
- **Query:** `/accounts/{address}/payments` for incoming transactions
- **Filter:** USDC asset transactions only
- **No signing** (view-only)

**USDC on Testnet:**
- Asset code: `USDC`
- Issuer: `GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5`

**Payment request format:**
- Uses Stellar URI scheme: `web+stellar:pay?destination={address}&amount={amount}&asset=USDC:{issuer}&memo={memo}`
- QR code encodes this URI for scanning by wallet apps
- Shareable link is this same URI for copying/sharing

## Error Handling

### User Input Validation
- Public key: Must start with "G", 56 characters, valid checksum
- Amount: Positive number, reasonable max (prevent typos)
- Memo: Optional, max 28 characters

### API Errors
- Horizon unavailable → "Unable to load payments" + retry button
- Rate limiting → Graceful degradation, cached data if available
- Invalid address lookup → "No payments found" (valid state, not error)

### Edge Cases
- New address with no payments → Empty state + helpful message
- Clear localStorage → Re-enter address option
- Testnet only → No mainnet switch needed
- Invalid USDC asset → Hardcode issuer, validate on load

### Loading States
- Initial load: Skeleton or "Loading..." for payment list
- Refresh: Inline spinner, preserve existing data

## Testing

### Manual Testing (Primary)
- Testnet USDC faucet or manual send for realistic demo
- Verify QR codes scan correctly
- Test shareable links
- Mobile responsive design verification

### Unit Tests (Minimal)
- Public key validation
- Amount parsing/validation
- Payment request URL generation

### Integration Tests (Optional)
- Mock Horizon API responses
- Test payment list rendering with sample data

### E2E Tests
- Not needed for initial demo version

## Scope Boundaries

**In Scope:**
- Single-user receive flow
- USDC asset only
- Testnet deployment
- Basic payment request generation
- Incoming transaction viewing

**Out of Scope (for initial version):**
- Wallet connection (Freighter, etc.)
- Sending payments
- Multiple asset support
- Mainnet deployment
- User accounts/authentication
- Backend server
- Push notifications
- Payment tracking beyond localStorage

## Success Criteria

1. User can enter their public key and see it persist across sessions
2. User can generate a payment request with amount and optional memo
3. Payment request displays as QR code + shareable link
4. User can view incoming USDC payments to their address
5. App handles errors gracefully (network issues, no payments, etc.)
6. Works on mobile devices (responsive design)
7. Demo-ready in under 5 minutes of explanation