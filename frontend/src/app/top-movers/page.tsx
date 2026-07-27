'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import TopMoversGrid from '@/components/TopMovers';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorState from '@/components/ErrorState';
import apiClient from '@/lib/api-client';
import { Commodity } from '@/lib/types';

export default function TopMoversPage() {
  const [commodities, setCommodities] = useState<Commodity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setError(null);
      const [all, top] = await Promise.all([
        apiClient.getCommodities(),
        apiClient.getTopMovers(),
      ]);
      setCommodities(top.length > 0 ? top : all);
    } catch {
      setError('Failed to load top movers');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-white">Top Movers</h1>
        <p className="text-[#8B8BA7] mt-1">Biggest movers in the QExchange economy</p>
      </motion.div>

      {/* Content */}
      {loading && <LoadingSpinner text="Loading top movers..." />}
      {error && <ErrorState message={error} onRetry={fetchData} />}

      {!loading && !error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <TopMoversGrid commodities={commodities} />

          {/* All commodities comparison */}
          {commodities.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8"
            >
              <h2 className="text-xl font-semibold text-white mb-4">All Commodities Comparison</h2>
              <div className="bg-[#1A1A2E] border border-[#2A2A3E] rounded-2xl p-5">
                <div className="space-y-4">
                  {[...commodities]
                    .sort((a, b) => Math.abs(b.priceChangePercent) - Math.abs(a.priceChangePercent))
                    .map((commodity) => (
                      <div key={commodity.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className="text-white font-medium w-20">{commodity.name}</span>
                          <span className="text-[#8B8BA7] text-xs capitalize">{commodity.id}</span>
                        </div>
                        <div className="flex items-center space-x-6">
                          <span className="text-white text-sm">${commodity.price.toFixed(2)}</span>
                          <span
                            className="text-sm font-medium w-20 text-right"
                            style={{
                              color: commodity.priceChangePercent >= 0 ? '#16C784' : '#EA3943',
                            }}
                          >
                            {commodity.priceChangePercent >= 0 ? '+' : ''}
                            {commodity.priceChangePercent.toFixed(2)}%
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}
