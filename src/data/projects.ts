import { ProjectType } from '../components/ui/ProjectCard';

// Using consistent English keys that will be translated via next-intl if necessary.
// Since these are case studies with complex custom text, we can structure localized versions 
// or feed them direct texts. We'll use english base here for demonstration.

export const projectsData: ProjectType[] = [
  {
    id: 'indexbozor',
    title: 'Indexbozor',
    shortDescription: 'Modern trading platform and marketplace with complex search, filtering by catalog, color, and attributes.',
    technologies: ['Next.js', 'TypeScript', 'Redux Toolkit', 'React Query', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1000&auto=format&fit=crop',
    role: 'Lead Frontend',
    link: 'https://indexbozor.uz/',
  },
  {
    id: 'tezparcel',
    title: 'TEZPARCEL Ecosystem',
    shortDescription: 'A complete logistics system for international cargo delivery, including an employee mobile app with Brother Label Printer integration.',
    technologies: ['Next.js', 'React Native', 'TypeScript', 'Brother Native SDK'],
    imageUrl: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?q=80&w=1000&auto=format&fit=crop',
    role: 'Mobile & Web Developer',
  },
  {
    id: 'uniclass',
    title: 'Uniclass Education',
    shortDescription: 'Multi-role online education system connecting students, teachers, and administrators with a high-performance, SEO-optimized interface.',
    technologies: ['Next.js App Router', 'TypeScript', 'Redux Toolkit'],
    imageUrl: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1000&auto=format&fit=crop',
    role: 'Frontend Architect',
  },
  {
    id: 'apexpizza',
    title: 'Apexpizza Automation',
    shortDescription: 'Full chain automation ecosystem consisting of an ordering web app, cross-platform customer app, delivery tracking, and internal management tools.',
    technologies: ['Next.js', 'React Native', 'Redux', 'Biometric Auth'],
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop',
    role: 'Senior Developer',
    link: 'https://apexpizza.uz/',
  },
  {
    id: 'applebro',
    title: 'Apple Bro CRM',
    shortDescription: 'Internal CRM system for electronics sales automation, robust marketing campaign tools, and real-time reporting metrics.',
    technologies: ['React.js', 'Redux Toolkit', 'Email/SMS APIs'],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
    role: 'Lead Developer',
  },
  {
    id: 'biznesaziya',
    title: 'Biznes Aziya App',
    shortDescription: 'Mobile deal finder application with robust offline support and fingerprint/PIN biometric authentication.',
    technologies: ['React Native', 'TypeScript', 'Biometric Auth'],
    imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1000&auto=format&fit=crop',
    role: 'Mobile Developer',
  }
];
