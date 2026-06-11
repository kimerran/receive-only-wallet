import Link from 'next/link';
import { Layout } from '@/components/Layout';

export default function Home() {
  return (
    <Layout>
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Receive USDC Payments
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          A simple way to receive USDC payments from family abroad.
          Built for the Philippines on Stellar.
        </p>

        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8 max-w-md mx-auto">
          <h2 className="text-lg font-semibold mb-4">How it works</h2>
          <div className="space-y-4 text-left">
            <div className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
                1
              </span>
              <p className="text-gray-600">Enter your Stellar public key</p>
            </div>
            <div className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
                2
              </span>
              <p className="text-gray-600">Create a payment request with amount</p>
            </div>
            <div className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
                3
              </span>
              <p className="text-gray-600">Share the QR code or link with sender</p>
            </div>
            <div className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
                4
              </span>
              <p className="text-gray-600">View incoming payments in real-time</p>
            </div>
          </div>
        </div>

        <Link
          href="/receive"
          className="inline-block px-8 py-3 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Get Started
        </Link>

        <p className="mt-6 text-sm text-gray-500">
          Using Stellar Testnet for demo purposes
        </p>
      </div>
    </Layout>
  );
}