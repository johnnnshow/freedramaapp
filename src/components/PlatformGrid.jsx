import { motion } from 'framer-motion';
import PlatformCard from './PlatformCard';
import LoadingSkeleton from './LoadingSkeleton';

export default function PlatformGrid({ platforms, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <LoadingSkeleton key={i} type="card" />
        ))}
      </div>
    );
  }

  if (platforms.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-20"
      >
        <div className="text-6xl mb-4 opacity-20">🎬</div>
        <h3 className="text-xl font-semibold text-gray-300 mb-2">No platforms found</h3>
        <p className="text-gray-500">Try a different search term or category filter.</p>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {platforms.map((platform, index) => (
        <PlatformCard key={platform.id} platform={platform} index={index} />
      ))}
    </div>
  );
}
