'use client';

import { motion } from 'framer-motion';
import SkillBadge from './SkillBadge';
import { skillsData } from '@/src/data/skills';
import { Code2, MonitorPlay, Database, Layers, Zap } from 'lucide-react';
import { useTranslations } from 'next-intl';

const icons = [Code2, MonitorPlay, Database, Layers, Zap];

export default function SkillsSection() {
  const t = useTranslations('Skills');

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-mono text-white mb-4">
            <span className="text-accent">{'// '}</span>{t('title')}
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            {t('description')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map((category, index) => {
            const Icon = icons[index % icons.length];
            const categoryKeys = ['frontend', 'mobile', 'state', 'architecture', 'integrations'];
            const categoryKey = categoryKeys[index];
            return (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass p-6 rounded-2xl"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-accent/10 text-accent">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{t(`SkillsData.${categoryKey}.title`)}</h3>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {t(`SkillsData.${categoryKey}.items`).split(', ').map((skill, i) => (
                    <SkillBadge key={skill} name={skill} delay={0.1 + (i * 0.05)} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
