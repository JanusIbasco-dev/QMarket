'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import MarketTable from '@/components/MarketTable';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorState from '@/components/ErrorState';
import Heatmap from '@/components/Heatmap';
import apiClient from '@/lib/api-client';
import { useWebSocket } from '@/hooks/useWebSocket';
import { Commodity } from '@/lib/types';

export default function MarketsPage() {
  const [commodities, setCommodities] = useState<Commodity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<'table' | 'heatmap'>('table');
  const { connected, subscribe } = useWebSocket();

  const fetchData = useCallback(async () => {
    try {
      setError(null);
      const data = await apiClient.getCommodities();
      setCommodities(data);
    } catch {
      setError('Failed to load market data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Live updates
  useEffect(() => {
    const unsub = subscribe((update) => {
      if (update.type === 'price_update' && update.commodity) {
        setCommodities((prev) =>
          prev.map((c) =>
            c.id === update.commodity
              ? {
                  ...c,
                  price: update.price ?? c.price,
                  priceChange: update.change ?? c.priceChange,
                  priceChangePercent: update.changePercent ?? c.priceChangePercent,
                  buyVolume: update.buyVolume ?? c.buyVolume,
                  sellVolume: update.sellVolume ?? c.sellVolume,
                }
              : c
          )
        );
      }
    });
    return () => unsub();
  }, [subscribe]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between mb-6"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">Markets</h1>
          <p className="text-[#8B8BA7] mt-1">Live commodity prices and market data</p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <div className="flex items-center space-x-1 bg-[#1A1A2E] rounded-lg p-1 border border-[#2A2A3E]">
            <button
              onClick={() => setView('table')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                view === 'table'
                  ? 'bg-[#3B82F6]/20 text-[#3B82F6]'
                  : 'text-[#8B8BA7] hover:text-white'
              }`}
            >
              Table
            </button>
            <button
              onClick={() => setView('heatmap')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                view === 'heatmap'
                  ? 'bg-[#3B82F6]/20 text-[#3B82F6]'
                  : 'text-[#8B8BA7] hover:text-white'
              }`}
            >
              Heatmap
            </button>
          </div>
          {connected && (
            <span className="flex items-center space-x-1.5 text-[#16C784] text-sm">
              <span className="w-2 h-2 rounded-full bg-[#16C784] animate-live" />
              <span>Live</span>
            </span>
          )}
        </div>
      </motion.div>

      {/* Content */}
      {loading && <LoadingSpinner text="Loading markets..." />}
      {error && <ErrorState message={error} onRetry={fetchData} />}

      {!loading && !error && commodities.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {view === 'table' ? (
            <div className="bg-[#1A1A2E] border border-[#2A2A3E] rounded-2xl overflow-hidden">
              <MarketTable commodities={commodities} />
            </div>
          ) : (
            <Heatmap commodities={commodities} />
          )}
        </motion.div>
      )}
    </div>
  );
}
