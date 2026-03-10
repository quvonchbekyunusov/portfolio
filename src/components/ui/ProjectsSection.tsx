'use client';

import { motion } from 'framer-motion';
import ProjectCard from '@/src/components/ui/ProjectCard';
import { projectsData } from '@/src/data/projects';
import { useTranslations } from 'next-intl';

export default function ProjectsSection() {
  const t = useTranslations('Projects');

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-mono text-white mb-4">
            <span className="text-primary">{'// '}</span>{t('title')}
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            {t('description')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => {
            const translatedProject = {
              ...project,
              title: t(`ProjectsData.${project.id}.title`),
              shortDescription: t(`ProjectsData.${project.id}.shortDescription`),
              role: t(`ProjectsData.${project.id}.role`),
            };
            return <ProjectCard key={project.id} project={translatedProject} index={index} />;
          })}
        </div>
      </div>
    </section>
  );
}
