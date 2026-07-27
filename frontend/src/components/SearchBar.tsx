'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';
import { COMMODITY_LABELS, COMMODITY_COLORS } from '@/lib/utils';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = Object.entries(COMMODITY_LABELS).filter(([id, label]) =>
    label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (id: string) => {
    setQuery('');
    setOpen(false);
    router.push(`/commodity/${id}`);
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B8BA7]" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search commodities..."
          className="w-full bg-[#1A1A2E] text-white text-sm rounded-lg pl-10 pr-4 py-2 border border-[#2A2A3E] focus:outline-none focus:border-[#3B82F6] transition-colors placeholder:text-[#8B8BA7]"
        />
      </div>

      <AnimatePresence>
        {open && query && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full mt-2 left-0 right-0 bg-[#1A1A2E] border border-[#2A2A3E] rounded-xl shadow-2xl overflow-hidden"
          >
            {filtered.length > 0 ? (
              filtered.map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => handleSelect(id)}
                  className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-[#2A2A3E] transition-colors text-left"
                >
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: COMMODITY_COLORS[id] }}
                  />
                  <span className="text-white text-sm font-medium">{label}</span>
                  <span className="text-[#8B8BA7] text-xs capitalize ml-auto">{id}</span>
                </button>
              ))
            ) : (
              <div className="px-4 py-3 text-[#8B8BA7] text-sm">
                No commodities found
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
