import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Download,
  Globe,
  Share2,
  Check,
  Smartphone,
  Tv,
  Tablet,
  Monitor,
  Star,
  Film,
  Play,
  Loader,
} from 'lucide-react';
import platformsData from '@/data/platforms.json';
import LoadingSkeleton from '@/components/LoadingSkeleton';
import SmartImage from '@/components/SmartImage';

// Single APK configuration
const APK_CONFIG = {
  downloadUrl: '/apk/app.apk',
  version: '2.0.1',
  fileSize: '45.2 MB'
};

const supportedDevices = [
  { name: 'Android', icon: Smartphone },
  { name: 'iPhone', icon: Smartphone },
  { name: 'Android TV', icon: Tv },
  { name: 'Smart TV', icon: Tv },
  { name: 'Tablet', icon: Tablet },
  { name: 'Desktop', icon: Monitor },
];

export default function PlatformDetails() {
  const { id } = useParams();
  const [platform, setPlatform] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [downloadState, setDownloadState] = useState('idle');
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      const found = platformsData.find((p) => p.id === parseInt(id));
      setPlatform(found);
      setLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
    return () => clearTimeout(t);
  }, [id]);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: platform?.name, url });
      } catch {}
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = async (platformName) => {
    if (downloadState === 'downloading') return;

    setDownloadState('downloading');
    setDownloadProgress(0);
    setError(null);

    try {
      console.log(`Downloading ${platformName} APK...`);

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
      link.download = `${platformName.toLowerCase().replace(/\s+/g, '-')}.apk`;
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

  // Render download button component
  const DownloadButton = ({ platformName, className = '' }) => {
    return (
      <button
        onClick={() => handleDownload(platformName)}
        disabled={downloadState === 'downloading'}
        className={`relative overflow-hidden flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-primary to-brand-primary/80 text-white font-semibold shadow-lg glow-primary transition-all ${
          downloadState === 'downloading' ? 'opacity-70 cursor-not-allowed' : 'hover:scale-105'
        } ${className}`}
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
              <span>Download APK {APK_CONFIG.version && `v${APK_CONFIG.version}`}</span>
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
      </button>
    );
  };

  if (loading) {
    return (
      <div className="pt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <LoadingSkeleton type="banner" />
      </div>
    );
  }

  if (!platform) {
    return (
      <div className="pt-32 pb-20 text-center max-w-2xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-4">Platform Not Found</h1>
        <p className="text-gray-500 mb-8">The platform you're looking for doesn't exist.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-primary text-white font-medium hover:bg-brand-primary/90 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-0">
      {/* Banner */}
      <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden">
        <SmartImage
          src={platform.banner}
          alt={platform.name}
          category={platform.category}
          type="banner"
          className="absolute inset-0 w-full h-full"
          imgClassName="scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-primary/60 to-transparent" />

        <div className="absolute top-24 left-0 right-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6 glass px-4 py-2 rounded-full"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative -mt-32 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-start gap-6 mb-8"
        >
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-4 border-bg-primary shadow-2xl">
            <SmartImage
              src={platform.logo}
              alt={platform.name}
              category={platform.category}
              type="logo"
              className="w-24 h-24 sm:w-32 sm:h-32"
            />
          </div>
          <div className="flex-1">
            <span className="inline-block text-xs font-medium px-3 py-1 rounded-full glass text-brand-accent mb-3">
              {platform.category}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display mb-3">
              {platform.name}
            </h1>
            <p className="text-gray-400 text-base sm:text-lg max-w-2xl leading-relaxed">
              {platform.description}
            </p>
          </div>
        </motion.div>

        {/* Error message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400"
            >
              <p className="text-sm">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          <DownloadButton platformName={platform.name} />
          
          <a
            href={platform.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl glass text-white font-semibold hover:bg-white/10 transition-all"
          >
            <Globe className="w-5 h-5" />
            Visit Website
          </a>
          
          <button
            onClick={handleShare}
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl glass text-white font-semibold hover:bg-white/10 transition-all"
          >
            {copied ? <Check className="w-5 h-5 text-emerald-400" /> : <Share2 className="w-5 h-5" />}
            {copied ? 'Link Copied!' : 'Share Platform'}
          </button>
        </motion.div>

        {/* Features & Popular content grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Features */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl glass p-6"
          >
            <h2 className="text-xl font-bold font-display mb-4 flex items-center gap-2">
              <Star className="w-5 h-5 text-brand-primary" />
              Platform Features
            </h2>
            <ul className="space-y-3">
              {[
                'High-quality streaming content',
                'Regular content updates',
                'Multi-device support',
                'User-friendly interface',
                `${platform.category} content library`,
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-300">
                  <div className="w-6 h-6 rounded-full bg-brand-accent/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 text-brand-accent" />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Popular content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl glass p-6"
          >
            <h2 className="text-xl font-bold font-display mb-4 flex items-center gap-2">
              <Film className="w-5 h-5 text-brand-accent" />
              Popular Content
            </h2>
            <div className="space-y-3">
              {platform.featured.map((title, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-primary/30 to-brand-accent/30 flex items-center justify-center flex-shrink-0">
                    <Play className="w-4 h-4 text-white fill-white" />
                  </div>
                  <span className="text-gray-200 font-medium">{title}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Screenshots */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-xl font-bold font-display mb-5">Screenshots</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[platform.banner, platform.logo, platform.banner].map((img, i) => (
              <div
                key={i}
                className="relative aspect-video rounded-xl overflow-hidden group"
              >
                <SmartImage
                  src={img}
                  alt={`Screenshot ${i + 1}`}
                  category={platform.category}
                  type="banner"
                  className="absolute inset-0 w-full h-full"
                  imgClassName="group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Supported devices */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl glass p-6 mb-12"
        >
          <h2 className="text-xl font-bold font-display mb-5">Supported Devices</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {supportedDevices.map((device, i) => (
              <motion.div
                key={device.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
              >
                <device.icon className="w-7 h-7 text-brand-accent" />
                <span className="text-sm text-gray-300">{device.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-gradient-to-br from-brand-primary/20 via-bg-card to-brand-accent/20 p-8 text-center mb-12"
        >
          <h3 className="text-2xl font-bold font-display mb-3">Ready to start streaming?</h3>
          <p className="text-gray-400 mb-6">Download {platform.name} and enjoy premium content today.</p>
          <DownloadButton 
            platformName={platform.name}
            className="inline-flex px-8 py-4 text-lg"
          />
        </motion.div>
      </div>
    </div>
  );
}