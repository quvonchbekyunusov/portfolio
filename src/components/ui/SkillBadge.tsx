'use client';

import { motion } from 'framer-motion';

export default function SkillBadge({ name, icon: Icon, delay = 0 }: { name: string; icon?: React.ElementType; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.05 }}
      className="flex items-center gap-2 px-4 py-2 glass rounded-lg border border-white/10 hover:border-accent/40 hover:bg-white/10 transition-colors cursor-default"
    >
      {Icon && <Icon className="w-4 h-4 text-accent" />}
      <span className="text-sm font-medium text-gray-200">{name}</span>
    </motion.div>
  );
}
