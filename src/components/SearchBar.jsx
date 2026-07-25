import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useState } from 'react';
import SmartImage from './SmartImage';

export default function SearchBar({ value, onChange, suggestions, onSuggestionClick }) {
  const [focused, setFocused] = useState(false);

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          placeholder="Search platforms... e.g. Netflix, Story, Reels"
          className="w-full pl-14 pr-12 py-4 rounded-2xl glass text-white placeholder-gray-500 focus:outline-none focus:border-brand-accent/50 focus:ring-2 focus:ring-brand-accent/20 transition-all text-base sm:text-lg"
        />
        {value && (
          <button
            onClick={() => onChange('')}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {focused && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full mt-2 left-0 right-0 glass-strong rounded-2xl overflow-hidden z-20 shadow-2xl"
          >
            <div className="p-2">
              <div className="px-3 py-2 text-xs text-gray-500 uppercase tracking-wider">
                Suggestions
              </div>
              {suggestions.slice(0, 6).map((platform) => (
                <button
                  key={platform.id}
                  onMouseDown={() => onSuggestionClick(platform.name)}
                  className="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-white/5 transition-all text-left"
                >
                  <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                    <SmartImage
                      src={platform.logo}
                      alt={platform.name}
                      category={platform.category}
                      type="logo"
                      className="w-10 h-10"
                    />
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm">{platform.name}</div>
                    <div className="text-gray-500 text-xs">{platform.category}</div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
