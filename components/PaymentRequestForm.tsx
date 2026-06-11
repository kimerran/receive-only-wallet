'use client';

import { useState } from 'react';
import { parseAmount, isValidMemo } from '@/lib/validation';
import { generatePaymentUri } from '@/lib/stellar';
import { PaymentRequest } from '@/lib/types';
import { savePaymentRequest } from '@/lib/storage';

interface PaymentRequestFormProps {
  recipientAddress: string;
  onRequestCreated: (request: PaymentRequest) => void;
}

export function PaymentRequestForm({ recipientAddress, onRequestCreated }: PaymentRequestFormProps) {
  const [amount, setAmount] = useState('');
  const [memo, setMemo] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate amount
    const parsedAmount = parseAmount(amount);
    if (!parsedAmount) {
      setError('Please enter a valid amount (positive number, max 7 decimals)');
      return;
    }

    // Validate memo
    if (!isValidMemo(memo)) {
      setError('Memo must be 28 characters or less');
      return;
    }

    // Generate payment URI
    const shareableUrl = generatePaymentUri(recipientAddress, parsedAmount.toString(), memo || undefined);

    // Create payment request
    const request: PaymentRequest = {
      id: crypto.randomUUID(),
      recipientAddress,
      amount: parsedAmount.toString(),
      memo: memo || '',
      createdAt: Date.now(),
      shareableUrl,
    };

    // Save to history
    savePaymentRequest(request);

    // Notify parent
    onRequestCreated(request);

    // Clear form
    setAmount('');
    setMemo('');
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h2 className="text-lg font-semibold mb-3">Request Payment</h2>
      <p className="text-sm text-gray-600 mb-4">
        Create a payment request to share with the sender.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
            Amount (USDC)
          </label>
          <input
            id="amount"
            type="text"
            inputMode="decimal"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setError(null);
            }}
            placeholder="0.00"
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="memo" className="block text-sm font-medium text-gray-700 mb-1">
            Memo (optional)
          </label>
          <input
            id="memo"
            type="text"
            value={memo}
            onChange={(e) => {
              setMemo(e.target.value);
              setError(null);
            }}
            placeholder="e.g., June rent"
            maxLength={28}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="mt-1 text-xs text-gray-500">{memo.length}/28 characters</p>
        </div>

        {error && (
          <p className="mb-4 text-sm text-red-600">{error}</p>
        )}

        <button
          type="submit"
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Generate Payment Request
        </button>
      </form>
    </div>
  );
}