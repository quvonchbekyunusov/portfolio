'use client';

import { motion } from 'framer-motion';
import { experienceData } from '@/src/data/experience';
import { useTranslations } from 'next-intl';

export default function ExperienceSection() {
  const t = useTranslations('Experience');

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-mono text-white mb-4">
            <span className="text-secondary">{'// '}</span>{t('title')}
          </h2>
        </motion.div>

        <div className="space-y-12">
          {experienceData.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="hidden md:block absolute left-[8.5rem] top-1 bottom-0 w-px bg-white/10" />
              <div className="hidden md:block absolute left-[8.1rem] top-2 w-3 h-3 rounded-full bg-secondary ring-4 ring-background" />
              
              <div className="md:grid md:grid-cols-[8rem_1fr] md:gap-12 items-start">
                <div className="mb-2 md:mb-0 text-gray-400 font-mono text-sm pt-1">
                  {t(`ExperienceData.${job.id}.period`)}
                </div>
                
                <div className="glass p-6 rounded-2xl border-white/5 hover:border-secondary/30 transition-colors">
                  <h3 className="text-xl font-bold text-white mb-1">{t(`ExperienceData.${job.id}.role`)}</h3>
                  <h4 className="text-secondary font-medium mb-4">{t(`ExperienceData.${job.id}.company`)}</h4>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {t(`ExperienceData.${job.id}.description`)}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
