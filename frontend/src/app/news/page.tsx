'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import NewsCard from '@/components/NewsCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorState from '@/components/ErrorState';
import apiClient from '@/lib/api-client';
import { useWebSocket } from '@/hooks/useWebSocket';
import { MarketNews } from '@/lib/types';
import { NewspaperIcon, FunnelIcon } from '@heroicons/react/24/outline';

const COMMODITY_FILTERS = ['All', 'Wheat', 'Iron', 'Gold', 'Diamond', 'Netherite'];

export default function NewsPage() {
  const [news, setNews] = useState<MarketNews[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState('All');
  const { subscribe } = useWebSocket();

  const fetchData = useCallback(async () => {
    try {
      setError(null);
      const data = await apiClient.getNews();
      // Sort newest first
      const sorted = [...data].sort(
        (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );
      setNews(sorted);
    } catch {
      setError('Failed to load news');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Live news updates
  useEffect(() => {
    const unsub = subscribe((update) => {
      if (update.type === 'market_news') {
        fetchData();
      }
    });
    return () => unsub();
  }, [subscribe, fetchData]);

  const filteredNews =
    filter === 'All'
      ? news
      : news.filter((n) => n.commodity?.toLowerCase() === filter.toLowerCase());

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between mb-6"
      >
        <div className="flex items-center space-x-3">
          <NewspaperIcon className="w-7 h-7 text-[#3B82F6]" />
          <div>
            <h1 className="text-3xl font-bold text-white">Market News</h1>
            <p className="text-[#8B8BA7] mt-1">Latest market news and events</p>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center space-x-2 mb-6 overflow-x-auto pb-2"
      >
        <FunnelIcon className="w-4 h-4 text-[#8B8BA7] shrink-0" />
        {COMMODITY_FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              filter === f
                ? 'bg-[#3B82F6]/20 text-[#3B82F6]'
                : 'bg-[#1A1A2E] text-[#8B8BA7] hover:text-white border border-[#2A2A3E]'
            }`}
          >
            {f}
          </button>
        ))}
      </motion.div>

      {/* Content */}
      {loading && <LoadingSpinner text="Loading news..." />}
      {error && <ErrorState message={error} onRetry={fetchData} />}

      {!loading && !error && (
        <>
          {filteredNews.length > 0 ? (
            <div className="space-y-3">
              {filteredNews.map((item, index) => (
                <NewsCard key={item.id || index} news={item} index={index} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <NewspaperIcon className="w-12 h-12 text-[#2A2A3E] mx-auto mb-3" />
              <p className="text-[#8B8BA7] text-sm">No news available for this filter</p>
            </motion.div>
          )}
        </>
      )}
    </div>
  );
}
