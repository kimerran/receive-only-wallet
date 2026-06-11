'use client';

import { useState } from 'react';
import { isValidPublicKey, truncatePublicKey } from '@/lib/validation';

interface PublicKeyInputProps {
  onSave: (publicKey: string) => void;
  currentAddress?: string;
  onChange?: () => void;
}

export function PublicKeyInput({ onSave, currentAddress, onChange }: PublicKeyInputProps) {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(!currentAddress);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!inputValue.trim()) {
      setError('Please enter a public key');
      return;
    }

    if (!isValidPublicKey(inputValue.trim())) {
      setError('Invalid public key. Must start with G and be 56 characters.');
      return;
    }

    onSave(inputValue.trim());
    setIsEditing(false);
    setInputValue('');
  };

  const handleChangeClick = () => {
    setIsEditing(true);
    setInputValue('');
    onChange?.();
  };

  const handleCancel = () => {
    if (currentAddress) {
      setIsEditing(false);
      setInputValue('');
      setError(null);
    }
  };

  if (!isEditing && currentAddress) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Receiving address</p>
            <p className="font-mono text-sm">{truncatePublicKey(currentAddress)}</p>
          </div>
          <button
            onClick={handleChangeClick}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            Change
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h2 className="text-lg font-semibold mb-3">Enter Your Address</h2>
      <p className="text-sm text-gray-600 mb-4">
        Enter your Stellar public key (starts with G) to receive payments.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="publicKey" className="block text-sm font-medium text-gray-700 mb-1">
            Public Key
          </label>
          <input
            id="publicKey"
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setError(null);
            }}
            placeholder="G..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {error && (
            <p className="mt-1 text-sm text-red-600">{error}</p>
          )}
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Save Address
          </button>
          {currentAddress && (
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 py-2 text-gray-600 hover:text-gray-800"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}