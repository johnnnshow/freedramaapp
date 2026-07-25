import { motion } from 'framer-motion';
import { Film, Smartphone, Headphones, Globe, Star, Crown, Tv, Zap } from 'lucide-react';

const categories = [
  { name: 'Movie Streaming', icon: Film, color: 'from-brand-primary/20 to-brand-primary/5', iconColor: 'text-brand-primary' },
  { name: 'Short Drama', icon: Tv, color: 'from-purple-500/20 to-purple-500/5', iconColor: 'text-purple-400' },
  { name: 'Reels', icon: Smartphone, color: 'from-brand-accent/20 to-brand-accent/5', iconColor: 'text-brand-accent' },
  { name: 'Audio Stories', icon: Headphones, color: 'from-emerald-500/20 to-emerald-500/5', iconColor: 'text-emerald-400' },
  { name: 'Regional', icon: Globe, color: 'from-amber-500/20 to-amber-500/5', iconColor: 'text-amber-400' },
  { name: 'Entertainment', icon: Star, color: 'from-rose-500/20 to-rose-500/5', iconColor: 'text-rose-400' },
  { name: 'Premium', icon: Crown, color: 'from-yellow-500/20 to-yellow-500/5', iconColor: 'text-yellow-400' },
  { name: 'Free', icon: Zap, color: 'from-teal-500/20 to-teal-500/5', iconColor: 'text-teal-400' },
];

export default function CategorySection({ onSelectCategory }) {
  return (
    <section id="categories" className="py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="text-sm font-medium text-brand-accent uppercase tracking-wider">
            Browse by type
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display mt-2 mb-3">
            Platform Categories
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Explore platforms by the type of content they offer
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((cat, index) => (
            <motion.button
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectCategory(cat.name)}
              className="group relative rounded-2xl glass p-6 text-left overflow-hidden hover:border-white/20 transition-all"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-50 group-hover:opacity-100 transition-opacity`} />
              <div className="relative z-10">
                <cat.icon className={`w-8 h-8 ${cat.iconColor} mb-3`} />
                <h3 className="font-semibold text-white text-sm sm:text-base">{cat.name}</h3>
                <p className="text-xs text-gray-500 mt-1">Tap to filter</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
