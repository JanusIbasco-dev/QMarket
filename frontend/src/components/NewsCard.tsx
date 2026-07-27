'use client';

import { motion } from 'framer-motion';
import { MarketNews } from '@/lib/types';
import { formatDateTime } from '@/lib/utils';
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/outline';

interface NewsCardProps {
  news: MarketNews;
  index: number;
}

export default function NewsCard({ news, index }: NewsCardProps) {
  const strengthPercent = Math.min(news.strength * 100, 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="bg-[#1A1A2E] border border-[#2A2A3E] rounded-2xl p-5 hover:border-[#3B82F6]/30 transition-colors"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          {/* Sentiment icon */}
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              news.bullish ? 'bg-[#16C784]/20' : 'bg-[#EA3943]/20'
            }`}
          >
            {news.bullish ? (
              <ArrowTrendingUpIcon className={`w-5 h-5 ${news.bullish ? 'text-[#16C784]' : 'text-[#EA3943]'}`} />
            ) : (
              <ArrowTrendingDownIcon className={`w-5 h-5 ${news.bullish ? 'text-[#16C784]' : 'text-[#EA3943]'}`} />
            )}
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm">{news.title}</h3>
            {news.commodity && (
              <span className="text-[#8B8BA7] text-xs capitalize">{news.commodity}</span>
            )}
          </div>
        </div>

        {/* Strength badge */}
        <div
          className={`px-2 py-1 rounded-lg text-xs font-medium ${
            news.bullish ? 'bg-[#16C784]/10 text-[#16C784]' : 'bg-[#EA3943]/10 text-[#EA3943]'
          }`}
        >
          {news.bullish ? 'Bullish' : 'Bearish'} {strengthPercent.toFixed(0)}%
        </div>
      </div>

      <p className="text-[#8B8BA7] text-sm mb-3 line-clamp-2">{news.description}</p>

      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center space-x-3">
          {/* Strength bar */}
          <div className="flex items-center space-x-1.5">
            <span className="text-[#8B8BA7]">Strength:</span>
            <div className="w-20 h-1.5 bg-[#2A2A3E] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${strengthPercent}%`,
                  backgroundColor: news.bullish ? '#16C784' : '#EA3943',
                }}
              />
            </div>
          </div>
          {news.remainingDuration > 0 && (
            <span className="text-[#8B8BA7]">
              {Math.floor(news.remainingDuration / 60)}m remaining
            </span>
          )}
        </div>
        <span className="text-[#8B8BA7]">{formatDateTime(news.timestamp)}</span>
      </div>
    </motion.div>
  );
}
