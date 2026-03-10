import { setRequestLocale } from 'next-intl/server';
import HeroSection from '@/src/components/ui/HeroSection';
import AboutSection from '@/src/components/ui/AboutSection';
import ProjectsSection from '@/src/components/ui/ProjectsSection';
import ExperienceSection from '@/src/components/ui/ExperienceSection';
import SkillsSection from '@/src/components/ui/SkillsSection';
import ContactSection from '@/src/components/ui/ContactSection';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="flex min-h-screen flex-col w-full relative">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
    </main>
  );
}
