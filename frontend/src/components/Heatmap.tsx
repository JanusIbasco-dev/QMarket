'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Commodity } from '@/lib/types';
import { formatPrice, formatVolume, getTrendColor } from '@/lib/utils';

interface HeatmapProps {
  commodities: Commodity[];
}

export default function Heatmap({ commodities }: HeatmapProps) {
  const router = useRouter();
  const maxVolume = Math.max(...commodities.map((c) => c.totalVolume || c.buyVolume + c.sellVolume), 1);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
      {commodities.map((commodity, index) => {
        const volume = commodity.totalVolume || commodity.buyVolume + commodity.sellVolume;
        const sizeRatio = volume / maxVolume;
        const isBullish = commodity.bullish || commodity.priceChange >= 0;

        // Size based on volume: bigger tile = higher volume
        const minSize = 1;
        const maxSize = 1.5;
        const scale = minSize + sizeRatio * (maxSize - minSize);

        return (
          <motion.div
            key={commodity.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => router.push(`/commodity/${commodity.id}`)}
            className="relative rounded-xl cursor-pointer overflow-hidden"
            style={{
              backgroundColor: isBullish ? '#16C784' : '#EA3943',
              opacity: 0.3 + sizeRatio * 0.7,
              minHeight: `${80 * scale}px`,
            }}
          >
            {/* Opacity overlay based on strength */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(135deg, transparent 0%, ${
                  isBullish ? '#16C784' : '#EA3943'
                } 100%)`,
                opacity: 0.3 + sizeRatio * 0.4,
              }}
            />

            {/* Content */}
            <div className="relative z-10 p-3 flex flex-col justify-between h-full">
              <div>
                <span className="text-white font-bold text-sm block">{commodity.name}</span>
                <span className="text-white/80 text-xs">{formatPrice(commodity.price)}</span>
              </div>
              <div className="mt-auto pt-2">
                <span className="text-white/90 text-xs">
                  Vol: {formatVolume(volume)}
                </span>
                <div className="flex items-center space-x-1 mt-1">
                  <span className="text-white text-xs font-medium">
                    {isBullish ? 'Bullish' : 'Bearish'}
                  </span>
                  <span className="text-white/70 text-xs">
                    {commodity.priceChangePercent >= 0 ? '+' : ''}
                    {commodity.priceChangePercent.toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
