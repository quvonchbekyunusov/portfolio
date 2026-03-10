'use client';

import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function ContactSection() {
  const t = useTranslations('Contact');

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-mono text-white">
            <span className="text-primary">{'// '}</span>{t('title')}
          </h2>
          
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {t('description')}
          </p>

          <a 
            href="mailto:quvonchbekyunusov998@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary hover:bg-primary/90 text-white font-medium text-lg transition-all shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] hover:-translate-y-1"
          >
            <Send className="w-5 h-5" />
            {t('sayHello')}
          </a>

          <div className="pt-12 flex justify-center gap-6">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="mailto:quvonchbekyunusov998@gmail.com" className="p-3 glass rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
