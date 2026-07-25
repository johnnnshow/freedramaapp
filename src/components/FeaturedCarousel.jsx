import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Star, ArrowRight } from 'lucide-react';
import SmartImage from './SmartImage';

export default function FeaturedCarousel({ platforms }) {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({ left: dir * amount, behavior: 'smooth' });
  };

  // Pick 6 featured platforms
  const featured = platforms.slice(0, 6);

  return (
    <section id="featured" className="py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-2"
            >
              <Star className="w-5 h-5 text-brand-primary fill-brand-primary" />
              <span className="text-sm font-medium text-brand-primary uppercase tracking-wider">
                Featured
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl md:text-4xl font-bold font-display"
            >
              Trending Platforms
            </motion.h2>
          </div>
          <div className="hidden sm:flex gap-2">
            <button
              onClick={() => scroll(-1)}
              className="p-3 rounded-full glass hover:bg-white/10 transition-all"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll(1)}
              className="p-3 rounded-full glass hover:bg-white/10 transition-all"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto no-scrollbar pb-4 -mx-4 px-4 snap-x snap-mandatory"
        >
          {featured.map((platform, index) => (
            <motion.div
              key={platform.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="flex-shrink-0 w-[300px] sm:w-[340px] snap-start"
            >
              <Link to={`/platform/${platform.id}`}>
                <div className="group relative h-44 sm:h-52 rounded-2xl overflow-hidden cursor-pointer">
                  <SmartImage
                    src={platform.banner}
                    alt={platform.name}
                    category={platform.category}
                    type="banner"
                    className="absolute inset-0 w-full h-full"
                    imgClassName="group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/20 to-brand-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 rounded-full glass-strong text-xs font-medium text-white">
                      #{index + 1} Trending
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-white/20">
                        <SmartImage
                          src={platform.logo}
                          alt={platform.name}
                          category={platform.category}
                          type="logo"
                          className="w-12 h-12"
                        />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold font-display text-white">{platform.name}</h3>
                        <p className="text-xs text-gray-300">{platform.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-brand-accent text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Explore now <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
