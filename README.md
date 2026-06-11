# Stellar Pay PH

## One-Line Description
A Philippines-focused remittance app for receiving USDC payments on Stellar testnet via QR codes and shareable links.

## Track
Track 1: Remittance & Cross-Border

## Problem It Solves
Filipinos receiving remittances from family abroad often face high fees, slow transfers, and complex processes with traditional services. This app provides a simple, no-wallet-required way to generate payment requests that senders can scan or click to send USDC on Stellar. Users only need their Stellar public key—no wallet connection, no complex onboarding—making it accessible for first-time crypto users.

## How It Uses Stellar
- **Horizon API**: Queries incoming USDC payments for any Stellar address in real-time
- **Stellar URI Scheme**: Generates `web+stellar:pay` URIs that encode destination, amount, and memo for seamless wallet integration
- **USDC on Testnet**: Uses Circle's USDC issuer (`GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5`) for stable, fiat-pegged payments
- **QR Codes**: Encodes payment requests as scannable QR codes compatible with Stellar wallets
- **LocalStorage**: Persists user address and payment request history locally for return visits

## GitHub Repository
https://github.com/[your-username]/stellar-pay-ph

## Network & Deployment
- **Network**: testnet
- **Live app URL**: runs locally — see instructions below
- **Contract IDs / asset issuers**: USDC issuer `GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5`

## Team
- [Your Name] — @[your-github-username]

## Novelty Note
Focused on the *receiver* experience rather than the sender—most remittance apps are built for people sending money, not receiving it. This receiver-first design strips away wallet complexity: just enter a public key, create a request, share the QR/link. No account creation, no onboarding friction.

## Anything Else
**Known limitations:**
- View-only (no wallet integration)—users must share their public key manually
- Testnet only for demo purposes
- Requires users to have a USDC trustline on their Stellar account

**What we'd build next:**
- Freighter wallet integration for one-click address retrieval
- Mainnet deployment
- Push notifications for incoming payments
- Transaction history export for record-keeping

---

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev -- --webpack
```

Note: The `--webpack` flag is required on some platforms where Turbopack isn't supported.

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## How to Use

1. Navigate to `/receive`
2. Enter your Stellar public key (starts with `G`)
3. Enter an amount in USDC and optional memo
4. Share the QR code or copy the link with the sender
5. View incoming payments in real-time

## Tech Stack

- [Next.js 16](https://nextjs.org/) - React framework with App Router
- [Stellar SDK](https://stellar.org/developers) - Horizon API integration
- [qrcode.react](https://github.com/zpao/qrcode.react) - QR code generation
- [Tailwind CSS](https://tailwindcss.com/) - Styling