import React, { useState } from 'react';
import { transactionsAPI } from '../services/api';
import { formatCurrency, formatDate, getStatusColor } from '../utils';
import { 
  MagnifyingGlassIcon,
  ArrowPathIcon,
  ClipboardIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon 
} from '@heroicons/react/24/outline';

const StatusCheck = () => {
  const [searchId, setSearchId] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchResult, setSearchResult] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    if (!searchId.trim()) {
      setError('Please enter a transaction ID or order ID');
      return;
    }

    setLoading(true);
    setError('');
    setSearchResult(null);
    
    try {
      const response = await transactionsAPI.checkStatus(searchId);
      setSearchResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Transaction not found or API error');
      console.error('Error checking transaction status:', err);
    } finally {
      setLoading(false);
    }
  };

  const [copiedText, setCopiedText] = useState('');

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(text);
      setTimeout(() => setCopiedText(''), 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Transaction Status Check
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Search for transaction details using transaction ID or order ID
        </p>
      </div>

      {/* Search Form */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Transaction ID or Order ID
            </label>
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  placeholder="Enter custom order ID (e.g., ORD001)"
                  className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <button
                onClick={handleSearch}
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading ? (
                  <ArrowPathIcon className="w-4 h-4 animate-spin" />
                ) : (
                  <MagnifyingGlassIcon className="w-4 h-4" />
                )}
                Search
              </button>
            </div>
          </div>
          
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 rounded-md">
              <XCircleIcon className="w-4 h-4 text-red-500" />
              <span className="text-sm text-red-600 dark:text-red-400">
                {error}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Search Results */}
      {searchResult && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white flex items-center gap-2">
              {searchResult.status === 'success' && <CheckCircleIcon className="w-5 h-5 text-green-500" />}
              {searchResult.status === 'failed' && <XCircleIcon className="w-5 h-5 text-red-500" />}
              {searchResult.status === 'pending' && <ClockIcon className="w-5 h-5 text-yellow-500" />}
              Transaction Details
            </h3>
            <span className={getStatusColor(searchResult.status)}>
              {searchResult.status?.charAt(0).toUpperCase() + searchResult.status?.slice(1)}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Transaction Information */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 dark:text-white">Transaction Information</h4>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Collect ID</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {searchResult.collect_id}
                    </span>
                    <button
                      onClick={() => copyToClipboard(searchResult.collect_id)}
                      className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                      title="Copy to clipboard"
                    >
                      {copiedText === searchResult.collect_id ? (
                        <CheckCircleIcon className="w-4 h-4 text-green-500" />
                      ) : (
                        <ClipboardIcon className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Custom Order ID</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {searchResult.custom_order_id}
                    </span>
                    <button
                      onClick={() => copyToClipboard(searchResult.custom_order_id)}
                      className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                      title="Copy to clipboard"
                    >
                      {copiedText === searchResult.custom_order_id ? (
                        <CheckCircleIcon className="w-4 h-4 text-green-500" />
                      ) : (
                        <ClipboardIcon className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Gateway</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {searchResult.gateway_name || searchResult.gateway}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Payment Mode</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {searchResult.payment_mode}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Payment Details</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {searchResult.payment_details}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Payment Time</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {searchResult.payment_time ? formatDate(searchResult.payment_time) : '-'}
                  </span>
                </div>
              </div>
            </div>

            {/* School & Payment Information */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 dark:text-white">School & Payment Information</h4>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">School ID</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {searchResult.school_id}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Order Amount</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {formatCurrency(searchResult.order_amount)}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Transaction Amount</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {formatCurrency(searchResult.transaction_amount)}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Bank Reference</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {searchResult.bank_reference || '-'}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Payment Message</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {searchResult.payment_message || '-'}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Error Message</span>
                  <span className="text-sm font-medium text-red-600 dark:text-red-400">
                    {searchResult.error_message && searchResult.error_message !== 'NA' ? searchResult.error_message : '-'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 flex gap-3">
            <button 
              onClick={handleSearch}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 flex items-center gap-2"
            >
              <ArrowPathIcon className="w-4 h-4" />
              Refresh Status
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StatusCheck;
