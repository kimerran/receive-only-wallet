'use client';

import { useState, useEffect } from 'react';
import { Layout } from '@/components/Layout';
import { PublicKeyInput } from '@/components/PublicKeyInput';
import { PaymentRequestForm } from '@/components/PaymentRequestForm';
import { PaymentRequestDisplay } from '@/components/PaymentRequestDisplay';
import { IncomingPaymentsList } from '@/components/IncomingPaymentsList';
import { UserAddress, PaymentRequest } from '@/lib/types';
import { loadUserAddress, saveUserAddress, clearUserAddress } from '@/lib/storage';

export default function ReceivePage() {
  const [userAddress, setUserAddress] = useState<UserAddress | null>(null);
  const [currentRequest, setCurrentRequest] = useState<PaymentRequest | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load saved address on mount
  useEffect(() => {
    const saved = loadUserAddress();
    if (saved) {
      setUserAddress(saved);
    }
    setIsLoading(false);
  }, []);

  const handleSaveAddress = (publicKey: string) => {
    const saved = saveUserAddress(publicKey);
    setUserAddress(saved);
  };

  const handleChangeAddress = () => {
    clearUserAddress();
    setUserAddress(null);
    setCurrentRequest(null);
  };

  const handleRequestCreated = (request: PaymentRequest) => {
    setCurrentRequest(request);
  };

  const handleCloseRequest = () => {
    setCurrentRequest(null);
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="animate-pulse">
          <div className="h-20 bg-gray-200 rounded mb-4"></div>
          <div className="h-40 bg-gray-100 rounded"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Receive Payments</h1>

        {/* Step 1: Public Key */}
        <section>
          <PublicKeyInput
            onSave={handleSaveAddress}
            currentAddress={userAddress?.publicKey}
            onChange={handleChangeAddress}
          />
        </section>

        {/* Step 2 & 3: Payment Request */}
        {userAddress && !currentRequest && (
          <section>
            <PaymentRequestForm
              recipientAddress={userAddress.publicKey}
              onRequestCreated={handleRequestCreated}
            />
          </section>
        )}

        {userAddress && currentRequest && (
          <section>
            <PaymentRequestDisplay
              request={currentRequest}
              onClose={handleCloseRequest}
            />
          </section>
        )}

        {/* Step 4: Incoming Payments */}
        {userAddress && (
          <section>
            <IncomingPaymentsList address={userAddress.publicKey} />
          </section>
        )}
      </div>
    </Layout>
  );
}