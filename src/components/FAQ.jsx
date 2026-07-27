import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'What is FreeDramaApp?',
    a: 'FreeDramaApp is a hub that brings together multiple streaming platforms — movies, web series, short dramas, reels, and audio stories — into one convenient place so you can discover and explore them easily.',
  },
  {
    q: 'How do I download an app?',
    a: 'Visit the platform details page and click the "Download APK" button. The download link is stored in our data file and can be updated at any time.',
  },
  {
    q: 'Is FreeDramaApp free to use?',
    a: 'Yes, FreeDramaApp is completely free to browse. Individual platforms may have their own subscription plans — check each platform page for details.',
  },
  {
    q: 'Which devices are supported?',
    a: 'Most platforms support Android, iPhone, Android TV, Smart TV, and tablets. Visit each platform page for specific device compatibility.',
  },
  {
    q: 'How often are platforms updated?',
    a: 'We regularly update our platform list. New platforms can be added by simply updating our data file.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500">Everything you need to know about FreeDramaApp</p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="rounded-2xl glass overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors"
              >
                <span className="font-medium text-white pr-4">{faq.q}</span>
                <motion.div
                  animate={{ rotate: open === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="w-5 h-5 text-brand-accent" />
                </motion.div>
              </button>
              <AnimatePresence>
                {open === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-gray-400 leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
