import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, TrendingUp, Search, Download, Loader, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Hero({ onExplore, onTrending, onSearch }) {
  const navigate = useNavigate();
  const [downloadState, setDownloadState] = useState('idle');
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [error, setError] = useState(null);

  // APK Configuration
  const APK_CONFIG = {
    downloadUrl: '/apk/app.apk', // Update with your actual APK path
    version: '2.0.1',
    fileSize: '45.2 MB'
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownload = async () => {
    if (downloadState === 'downloading') return;

    setDownloadState('downloading');
    setDownloadProgress(0);
    setError(null);

    try {
      console.log('Downloading APK...');

      // Fetch the APK file
      const response = await fetch(APK_CONFIG.downloadUrl);
      
      if (!response.ok) {
        throw new Error(`Failed to download: ${response.status} ${response.statusText}`);
      }

      // Get content length for progress tracking
      const contentLength = response.headers.get('content-length');
      const total = contentLength ? parseInt(contentLength, 10) : 0;
      const reader = response.body?.getReader();
      
      if (!reader) {
        throw new Error('Unable to read download stream');
      }

      let received = 0;
      const chunks = [];

      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;

        chunks.push(value);
        received += value.length;

        if (total) {
          const progress = Math.round((received / total) * 100);
          setDownloadProgress(progress);
        }
      }

      // Create blob from chunks
      const blob = new Blob(chunks, { type: 'application/vnd.android.package-archive' });
      
      // Create download link
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `streaming-app.apk`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up
      URL.revokeObjectURL(url);
      
      setDownloadState('complete');
      
      // Reset after 3 seconds
      setTimeout(() => {
        setDownloadState('idle');
        setDownloadProgress(0);
      }, 3000);

    } catch (err) {
      console.error('Download failed:', err);
      setError('Download failed. Please try again.');
      setDownloadState('idle');
      
      // Fallback: Open in new tab
      window.open(APK_CONFIG.downloadUrl, '_blank');
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden animated-gradient pt-20">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, -50, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-brand-primary/20 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -80, 0], y: [0, 60, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-brand-accent/20 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 w-72 h-72 rounded-full bg-purple-600/10 blur-[100px]"
        />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
        >
          <Sparkles className="w-4 h-4 text-brand-accent" />
          <span className="text-sm text-gray-300">18+ Streaming Platforms in One Hub</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-display leading-[1.1] mb-6"
        >
          All Your Streaming
          <br />
          <span className="gradient-text">Platforms in One Place</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg sm:text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
        >
          Movies • Web Series • Short Dramas • Reels • Audio Stories
        </motion.p>

        {/* Error message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 max-w-md mx-auto"
            >
              <p className="text-sm">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          {/* Download APK Button */}
          <motion.button
            whileHover={{ scale: downloadState === 'idle' ? 1.05 : 1 }}
            whileTap={{ scale: downloadState === 'idle' ? 0.97 : 1 }}
            onClick={handleDownload}
            disabled={downloadState === 'downloading'}
            className={`relative overflow-hidden w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-brand-primary to-brand-primary/80 text-white font-semibold shadow-lg glow-primary hover:shadow-brand-primary/50 transition-all flex items-center justify-center gap-2 ${
              downloadState === 'downloading' ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            <AnimatePresence mode="wait">
              {downloadState === 'idle' && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  <span>Download App </span>
                </motion.div>
              )}

              {downloadState === 'downloading' && (
                <motion.div
                  key="downloading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-3 w-full"
                >
                  <Loader className="w-5 h-5 animate-spin" />
                  <span className="flex-1 text-left">Downloading</span>
                  <span className="text-sm font-mono">{downloadProgress}%</span>
                </motion.div>
              )}

              {downloadState === 'complete' && (
                <motion.div
                  key="complete"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex items-center gap-2"
                >
                  <Check className="w-5 h-5 text-emerald-400" />
                  <span>Download Complete!</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Progress bar background */}
            {downloadState === 'downloading' && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                <motion.div
                  className="h-full bg-white"
                  initial={{ width: '0%' }}
                  animate={{ width: `${downloadProgress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            )}
          </motion.button>

          {/* Explore Platforms Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo('platforms')}
            className="w-full sm:w-auto px-8 py-4 rounded-xl glass text-white font-semibold hover:bg-white/10 transition-all flex items-center justify-center gap-2"
          >
            <Search className="w-5 h-5" />
            Explore Platforms
          </motion.button>

          {/* Trending Platforms Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo('featured')}
            className="w-full sm:w-auto px-8 py-4 rounded-xl glass text-white font-semibold hover:bg-white/10 transition-all flex items-center justify-center gap-2"
          >
            <TrendingUp className="w-5 h-5 text-brand-accent" />
            Trending Platforms
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex items-center justify-center gap-8 sm:gap-12 flex-wrap"
        >
          {[
            { label: 'Platforms', value: '18+' },
            { label: 'Categories', value: '8' },
            { label: 'Free Access', value: '100%' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-primary to-transparent" />
    </section>
  );
}