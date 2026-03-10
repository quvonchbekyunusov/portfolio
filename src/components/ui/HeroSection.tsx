'use client';

import { motion, Variants } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Terminal, Code2, Cpu } from 'lucide-react';

export default function HeroSection() {
  const t = useTranslations('Hero');

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] pointer-events-none" />

      <motion.div
        className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col space-y-8">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-medium text-gray-300">{t('available')}</span>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              <h2 className="text-xl md:text-2xl font-mono text-primary font-medium tracking-tight">
                {t('greeting')}
              </h2>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white">
                {t('name')}
              </h1>
              <h3 className="text-2xl md:text-3xl text-gray-400 font-medium">
                {t('title')}
              </h3>
            </motion.div>

            <motion.p variants={itemVariants} className="text-lg text-gray-400 max-w-lg leading-relaxed">
              {t('description')}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
              <a href="#projects" className="px-8 py-3 rounded-md bg-primary hover:bg-primary/90 text-white font-medium transition-colors shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                {t('viewWork')}
              </a>
              <a href="#contact" className="px-8 py-3 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-colors backdrop-blur-md">
                {t('contactMe')}
              </a>
            </motion.div>
          </div>

          <motion.div 
            variants={itemVariants}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            {/* Abstract visual representing code/terminal */}
            <div className="glass w-full max-w-md aspect-square rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-10 bg-white/5 border-b border-white/10 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="p-6 pt-16 font-mono text-sm text-gray-400 space-y-4">
                <p><span className="text-primary">const</span> <span className="text-white">developer</span> = {'{'}</p>
                <p className="pl-4">name: <span className="text-accent">&apos;{t('name')}&apos;</span>,</p>
                <p className="pl-4">role: <span className="text-accent">&apos;{t('title')}&apos;</span>,</p>
                <p className="pl-4">skills: [<span className="text-accent">&apos;React&apos;</span>, <span className="text-accent">&apos;Next.js&apos;</span>, <span className="text-accent">&apos;React Native&apos;</span>],</p>
                <p className="pl-4">passion: <span className="text-accent">&apos;{t('devPassion')}&apos;</span></p>
                <p>{'};'}</p>
                
                <p className="pt-4 text-gray-500 animate-pulse">_</p>
              </div>
              
              {/* Floating decorative elements */}
              <motion.div 
                className="absolute -right-12 top-1/4 glass p-4 rounded-2xl"
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Code2 className="w-8 h-8 text-primary" />
              </motion.div>
              <motion.div 
                className="absolute -left-8 bottom-1/4 glass p-4 rounded-2xl"
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Terminal className="w-8 h-8 text-accent" />
              </motion.div>
              <motion.div 
                className="absolute right-8 -bottom-8 glass p-4 rounded-2xl"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Cpu className="w-8 h-8 text-secondary" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
