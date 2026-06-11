'use client';

import { useState, useEffect } from 'react';
import { IncomingPayment } from '@/lib/types';
import { fetchIncomingPayments } from '@/lib/stellar';
import { truncatePublicKey } from '@/lib/validation';

interface IncomingPaymentsListProps {
  address: string;
}

export function IncomingPaymentsList({ address }: IncomingPaymentsListProps) {
  const [payments, setPayments] = useState<IncomingPayment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPayments = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchIncomingPayments(address);
      setPayments(data);
    } catch (err) {
      setError('Unable to load payments. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPayments();
  }, [address]);

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString('en-PH', {
      dateStyle: 'short',
      timeStyle: 'short',
    });
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            <div className="h-12 bg-gray-100 rounded"></div>
            <div className="h-12 bg-gray-100 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <p className="text-red-600 mb-3">{error}</p>
        <button
          onClick={loadPayments}
          className="px-4 py-2 text-sm text-blue-600 hover:text-blue-800"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (payments.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
        <svg className="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
        <p className="text-gray-500 mb-1">No payments yet</p>
        <p className="text-sm text-gray-400">
          Share your payment request to receive USDC
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Incoming Payments</h2>
        <button
          onClick={loadPayments}
          className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0c-2.037.605-4.165.885-6.319.885-2.154 0-4.282-.28-6.319-.885m0 0H9m11 11H4" />
          </svg>
          Refresh
        </button>
      </div>

      <div className="space-y-3">
        {payments.map((payment) => (
          <div
            key={payment.id}
            className="border border-gray-100 rounded-lg p-3 hover:bg-gray-50"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-green-600">+{payment.amount} USDC</p>
                <p className="text-sm text-gray-500 mt-1">
                  From: {truncatePublicKey(payment.from)}
                </p>
                {payment.memo && (
                  <p className="text-sm text-gray-400 mt-1">Memo: {payment.memo}</p>
                )}
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">{formatDate(payment.timestamp)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}