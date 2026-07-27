import { motion } from 'framer-motion';
import { Sparkles, Users, Globe, Zap, Target, Heart } from 'lucide-react';

const stats = [
  { icon: Users, label: 'Platforms Listed', value: '18+' },
  { icon: Globe, label: 'Categories', value: '8' },
  { icon: Zap, label: 'Free Access', value: '100%' },
  { icon: Heart, label: 'Built for Streamers', value: '∞' },
];

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    desc: 'To simplify how you discover streaming platforms by bringing them all into one beautiful, easy-to-navigate hub.',
  },
  {
    icon: Sparkles,
    title: 'What We Do',
    desc: 'We curate and organize OTT, short-drama, reel, and audio-story platforms so you spend less time searching and more time watching.',
  },
  {
    icon: Heart,
    title: 'Why FreeDramaApp',
    desc: 'A clean, ad-light, mobile-first experience designed for real users — not a cluttered directory of links.',
  },
];

export default function About() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-brand-accent uppercase tracking-wider">
            About Us
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display mt-2 mb-4">
            The Story Behind <span className="gradient-text">FreeDramaApp</span>
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
            FreeDramaApp was built to solve one simple problem: there are too many streaming platforms
            and no single place to discover them all. We bring movies, web series, short dramas, reels,
            and audio stories together under one premium, easy-to-use hub.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl glass p-6 text-center"
            >
              <stat.icon className="w-8 h-8 text-brand-accent mx-auto mb-3" />
              <div className="text-2xl font-bold gradient-text">{stat.value}</div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Values */}
        <div className="space-y-6">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl glass p-6 flex gap-5"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-primary/20 to-brand-accent/20 flex items-center justify-center flex-shrink-0">
                <value.icon className="w-7 h-7 text-brand-accent" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-display mb-2">{value.title}</h3>
                <p className="text-gray-400 leading-relaxed">{value.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
