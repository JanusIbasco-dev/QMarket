'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import ServerStatusDisplay from '@/components/ServerStatus';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorState from '@/components/ErrorState';
import apiClient from '@/lib/api-client';
import { useWebSocket } from '@/hooks/useWebSocket';
import { ServerStatus } from '@/lib/types';
import { ClockIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

export default function StatusPage() {
  const [status, setStatus] = useState<ServerStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { connected, subscribe } = useWebSocket();
  const [lastFetch, setLastFetch] = useState<Date>(new Date());

  const fetchData = useCallback(async () => {
    try {
      setError(null);
      const data = await apiClient.getStatus();
      setStatus(data);
      setLastFetch(new Date());
    } catch {
      setError('Failed to load server status');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [fetchData]);

  // Live status updates
  useEffect(() => {
    const unsub = subscribe((update) => {
      if (update.type === 'status_update') {
        fetchData();
      }
    });
    return () => unsub();
  }, [subscribe, fetchData]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between mb-8"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">Server Status</h1>
          <p className="text-[#8B8BA7] mt-1">QExchange server and API status</p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <button
            onClick={fetchData}
            className="flex items-center space-x-2 px-4 py-2 bg-[#1A1A2E] border border-[#2A2A3E] rounded-lg text-[#8B8BA7] hover:text-white hover:border-[#3B82F6] transition-colors"
          >
            <ArrowPathIcon className="w-4 h-4" />
            <span className="text-sm">Refresh</span>
          </button>
        </div>
      </motion.div>

      {/* Content */}
      {loading && <LoadingSpinner text="Loading server status..." />}
      {error && <ErrorState message={error} onRetry={fetchData} />}

      {!loading && !error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <ServerStatusDisplay status={status} loading={false} wsConnected={connected} />

          {/* Last fetch time */}
          <div className="flex items-center space-x-2 mt-6 text-[#8B8BA7] text-sm">
            <ClockIcon className="w-4 h-4" />
            <span>Last updated: {lastFetch.toLocaleTimeString()}</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
