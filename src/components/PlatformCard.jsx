import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import SmartImage from './SmartImage';

const categoryColors = {
  'Movie Streaming': 'from-brand-primary/20 to-brand-primary/5 text-brand-primary',
  'Short Drama': 'from-purple-500/20 to-purple-500/5 text-purple-400',
  Reels: 'from-brand-accent/20 to-brand-accent/5 text-brand-accent',
  'Audio Stories': 'from-emerald-500/20 to-emerald-500/5 text-emerald-400',
  Regional: 'from-amber-500/20 to-amber-500/5 text-amber-400',
  Entertainment: 'from-rose-500/20 to-rose-500/5 text-rose-400',
  Premium: 'from-yellow-500/20 to-yellow-500/5 text-yellow-400',
  Free: 'from-teal-500/20 to-teal-500/5 text-teal-400',
};

export default function PlatformCard({ platform, index = 0 }) {
  const colorClass = categoryColors[platform.category] || categoryColors['Movie Streaming'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.06 }}
      whileHover={{ y: -8 }}
      className="group relative"
    >
      <Link to={`/platform/${platform.id}`} className="block">
        <div className="relative h-full rounded-2xl bg-bg-card border border-white/5 overflow-hidden transition-all duration-300 group-hover:border-white/20 group-hover:shadow-2xl group-hover:shadow-black/50">
          {/* Gradient glow on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-brand-primary/10 via-transparent to-brand-accent/10 pointer-events-none" />

          {/* Logo area */}
          <div className="relative h-40 overflow-hidden">
            <div className={`absolute inset-0 bg-gradient-to-br ${colorClass}`} />
            <div className="absolute inset-0 flex items-center justify-center p-6">
              <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-xl group-hover:scale-110 transition-transform duration-500">
                <SmartImage
                  src={platform.logo}
                  alt={platform.name}
                  category={platform.category}
                  type="logo"
                  className="w-20 h-20"
                />
              </div>
            </div>
            {/* Play overlay */}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0.8 }}
                whileHover={{ scale: 1 }}
                className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center"
              >
                <Play className="w-6 h-6 text-white fill-white ml-1" />
              </motion.div>
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <div className="flex items-center justify-between mb-2">
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full bg-gradient-to-r ${colorClass}`}>
                {platform.category}
              </span>
            </div>
            <h3 className="text-lg font-bold font-display text-white mb-2 group-hover:gradient-text transition-all">
              {platform.name}
            </h3>
            <p className="text-sm text-gray-400 line-clamp-2 mb-4 leading-relaxed">
              {platform.description}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">{platform.featured?.length || 0} titles</span>
              <div className="flex items-center gap-1 text-brand-accent text-sm font-medium group-hover:gap-2 transition-all">
                Explore
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
