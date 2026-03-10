'use client';

import { motion } from 'framer-motion';
import { Terminal, Laptop, Rocket } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function AboutSection() {
  const t = useTranslations('About');

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold font-mono text-white mb-6">
              <span className="text-primary">{'// '}</span>{t('title')}
            </h2>
            <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
              <p>{t('p1')}</p>
              <p>{t('p2')}</p>
              <p>{t('p3')}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="glass p-6 rounded-2xl space-y-4 hover:border-primary/30 transition-colors">
              <Terminal className="w-8 h-8 text-primary" />
              <h3 className="text-xl font-bold text-white">{t('yearsExp')}</h3>
              <p className="text-sm text-gray-400">{t('yearsExpDesc')}</p>
            </div>
            <div className="glass p-6 rounded-2xl space-y-4 hover:border-secondary/30 transition-colors">
              <Laptop className="w-8 h-8 text-secondary" />
              <h3 className="text-xl font-bold text-white">{t('frontendLead')}</h3>
              <p className="text-sm text-gray-400">{t('frontendLeadDesc')}</p>
            </div>
            <div className="glass p-6 rounded-2xl space-y-4 hover:border-accent/30 transition-colors sm:col-span-2">
              <Rocket className="w-8 h-8 text-accent" />
              <h3 className="text-xl font-bold text-white">{t('mobileDev')}</h3>
              <p className="text-sm text-gray-400">{t('mobileDevDesc')}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
