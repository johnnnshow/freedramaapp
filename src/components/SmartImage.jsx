import { useState, useEffect } from 'react';

const categoryGradients = {
  'Movie Streaming': 'from-brand-primary/40 to-brand-primary/10',
  'Short Drama': 'from-purple-500/40 to-purple-500/10',
  Reels: 'from-brand-accent/40 to-brand-accent/10',
  'Audio Stories': 'from-emerald-500/40 to-emerald-500/10',
  Regional: 'from-amber-500/40 to-amber-500/10',
  Entertainment: 'from-rose-500/40 to-rose-500/10',
  Premium: 'from-yellow-500/40 to-yellow-500/10',
  Free: 'from-teal-500/40 to-teal-500/10',
};

export default function SmartImage({ src, alt, category, type = 'logo', className = '', imgClassName = '' }) {
  const [error, setError] = useState(false);

  useEffect(() => {
    setError(false);
  }, [src]);

  const gradient = categoryGradients[category] || 'from-brand-primary/40 to-brand-accent/10';
  const initial = alt?.charAt(0)?.toUpperCase() || '?';

  if (error || !src || src === '#') {
    if (type === 'banner') {
      return (
        <div className={`relative bg-gradient-to-br ${gradient} ${className}`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl sm:text-8xl font-bold font-display text-white/30 mb-2">
                {initial}
              </div>
              <div className="text-sm text-white/40">{alt}</div>
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
      );
    }
    return (
      <div className={`bg-gradient-to-br ${gradient} flex items-center justify-center ${className}`}>
        <span className="text-2xl sm:text-3xl font-bold font-display text-white/70">{initial}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
