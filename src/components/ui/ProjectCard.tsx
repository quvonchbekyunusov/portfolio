'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

export interface ProjectType {
  id: string;
  title: string;
  shortDescription: string;
  technologies: string[];
  imageUrl: string;
  role: string;
  link?: string;
  github?: string;
}

export default function ProjectCard({ project, index }: { project: ProjectType; index: number }) {
  const t = useTranslations('Projects');

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative flex flex-col justify-between glass overflow-hidden rounded-2xl hover:border-primary/30 transition-colors"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/90 z-10 pointer-events-none" />
      
      <div className="relative h-64 overflow-hidden">
        {project.imageUrl ? (
          <Image 
            src={project.imageUrl} 
            alt={project.title} 
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-white/5 flex items-center justify-center">
            <span className="text-gray-500 font-mono">{t('noImage')}</span>
          </div>
        )}
      </div>

      <div className="relative z-20 p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <span className="text-xs font-mono px-2 py-1 rounded bg-secondary/20 text-secondary border border-secondary/20">
            {project.role}
          </span>
        </div>
        
        <p className="text-gray-400 text-sm mb-6 flex-grow">
          {project.shortDescription}
        </p>
        
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="text-xs font-mono text-gray-300 bg-white/5 px-2 py-1 rounded border border-white/5">
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="text-xs font-mono text-gray-400 px-2 py-1">+{project.technologies.length - 4}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
