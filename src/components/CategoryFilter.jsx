import { motion } from 'framer-motion';

const filters = [
  { label: 'All', value: 'all', icon: '✦' },
  { label: 'Movies', value: 'Movie Streaming', icon: '🎬' },
  { label: 'Short Drama', value: 'Short Drama', icon: '🎭' },
  { label: 'Reels', value: 'Reels', icon: '📱' },
  { label: 'Audio', value: 'Audio Stories', icon: '🎧' },
  { label: 'Regional', value: 'Regional', icon: '🌐' },
  { label: 'Entertainment', value: 'Entertainment', icon: '⭐' },
  { label: 'Premium', value: 'Premium', icon: '👑' },
  { label: 'Free', value: 'Free', icon: '🔓' },
];

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 sm:gap-3 justify-center">
      {filters.map((filter) => {
        const isActive = active === filter.value;
        return (
          <motion.button
            key={filter.value}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onChange(filter.value)}
            className={`relative px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
              isActive
                ? 'text-white'
                : 'text-gray-400 hover:text-white glass'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="active-filter"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-primary to-brand-accent"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <span className="text-xs">{filter.icon}</span>
              {filter.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
