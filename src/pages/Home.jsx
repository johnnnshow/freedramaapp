import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import platformsData from '@/data/platforms.json';
import Hero from '@/components/Hero';
import SearchBar from '@/components/SearchBar';
import CategoryFilter from '@/components/CategoryFilter';
import CategorySection from '@/components/CategorySection';
import FeaturedCarousel from '@/components/FeaturedCarousel';
import PlatformGrid from '@/components/PlatformGrid';
import FAQ from '@/components/FAQ';

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [activeFilter, setActiveFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) {
      setSearchQuery(q);
      setTimeout(() => {
        document.getElementById('platforms')?.scrollIntoView({ behavior: 'smooth' });
      }, 200);
    }
  }, [searchParams]);

  const platforms = platformsData;

  const suggestions = useMemo(() => {
    if (!searchQuery) return [];
    return platforms.filter((p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, platforms]);

  const filteredPlatforms = useMemo(() => {
    return platforms.filter((p) => {
      const matchesSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter =
        activeFilter === 'all' || p.category === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [platforms, searchQuery, activeFilter]);

  const handleSearch = (value) => {
    setSearchQuery(value);
    if (value) {
      setSearchParams({ q: value });
    } else if (searchParams.get('q')) {
      setSearchParams({});
    }
  };

  const handleSuggestionClick = (name) => {
    handleSearch(name);
    document.getElementById('platforms')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCategorySelect = (cat) => {
    setActiveFilter(cat);
    document.getElementById('platforms')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <Hero />

      <FeaturedCarousel platforms={platforms} />

      <CategorySection onSelectCategory={handleCategorySelect} />

      {/* Platforms section */}
      <section id="platforms" className="py-16 sm:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="text-sm font-medium text-brand-primary uppercase tracking-wider">
              All Platforms
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display mt-2 mb-3">
              Explore Every Platform
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto mb-8">
              Search and filter through {platforms.length} streaming platforms
            </p>
            <SearchBar
              value={searchQuery}
              onChange={handleSearch}
              suggestions={suggestions}
              onSuggestionClick={handleSuggestionClick}
            />
          </motion.div>

          <div className="mb-10">
            <CategoryFilter active={activeFilter} onChange={setActiveFilter} />
          </div>

          <PlatformGrid platforms={filteredPlatforms} loading={loading} />

          {filteredPlatforms.length > 0 && (
            <p className="text-center text-sm text-gray-600 mt-8">
              Showing {filteredPlatforms.length} of {platforms.length} platforms
            </p>
          )}
        </div>
      </section>

      <FAQ />
    </div>
  );
}
