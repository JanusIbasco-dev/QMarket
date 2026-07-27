'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { formatPrice, formatPercent, getChangeColor } from '@/lib/utils';

interface PriceChangeProps {
  price: number;
  change: number;
  changePercent: number;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function PriceChange({
  price,
  change,
  changePercent,
  showIcon = true,
  size = 'md',
}: PriceChangeProps) {
  const color = getChangeColor(change);
  const isUp = change >= 0;

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  const percentSize = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  return (
    <div className="flex flex-col">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={price}
          initial={{ opacity: 0, y: isUp ? -10 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className={`font-bold text-white ${sizeClasses[size]}`}
        >
          ${formatPrice(price)}
        </motion.span>
      </AnimatePresence>
      <div className="flex items-center space-x-1">
        {showIcon && (
          <motion.span
            initial={{ rotate: 0 }}
            animate={{ rotate: isUp ? 0 : 180 }}
            className={`${percentSize[size]} font-medium`}
            style={{ color }}
          >
            ▲
          </motion.span>
        )}
        <motion.span
          key={`${change}-${changePercent}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`${percentSize[size]} font-medium`}
          style={{ color }}
        >
          {formatPercent(changePercent)}
        </motion.span>
      </div>
    </div>
  );
}
