'use client';

import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { PaymentRequest } from '@/lib/types';
import { truncatePublicKey } from '@/lib/validation';

interface PaymentRequestDisplayProps {
  request: PaymentRequest;
  onClose: () => void;
}

export function PaymentRequestDisplay({ request, onClose }: PaymentRequestDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(request.shareableUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString('en-PH', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-lg font-semibold">Payment Request</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600"
          aria-label="Close"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="flex flex-col items-center mb-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200 mb-4">
          <QRCodeSVG
            value={request.shareableUrl}
            size={200}
            level="M"
            includeMargin={false}
          />
        </div>
        <p className="text-sm text-gray-500">Scan to send payment</p>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between">
          <span className="text-gray-500">Amount:</span>
          <span className="font-semibold">{request.amount} USDC</span>
        </div>
        {request.memo && (
          <div className="flex justify-between">
            <span className="text-gray-500">Memo:</span>
            <span>{request.memo}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span className="text-gray-500">To:</span>
          <span className="font-mono text-sm">{truncatePublicKey(request.recipientAddress)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Created:</span>
          <span>{formatDate(request.createdAt)}</span>
        </div>
      </div>

      <div className="space-y-2">
        <button
          onClick={handleCopyLink}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center justify-center gap-2"
        >
          {copied ? (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy Link
            </>
          )}
        </button>

        <button
          onClick={onClose}
          className="w-full px-4 py-2 text-gray-600 hover:text-gray-800"
        >
          Create Another Request
        </button>
      </div>
    </div>
  );
}