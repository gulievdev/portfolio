export interface Project {
  slug: string;
  title: string;
  type: string;
  image: string;
  description: string;
  longDescription: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  highlights: string[];
  role: string;
}

export const PROJECTS: Project[] = [
  {
    slug: 'portfolio-website',
    title: 'Portfolio Website',
    type: 'Web Application',
    image: '/Portfolio.png',
    description: 'A polished personal site for presenting my background, experience, and featured case studies.',
    longDescription: 'This portfolio site highlights selected work, experience, and writing. It focuses on fast load times, clean typography, and polished interactions so visitors quickly understand my capabilities.',
    technologies: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Supabase', 'Prisma', 'Vercel Edge Functions'],
    liveUrl: 'https://floser.now.sh',
    githubUrl: 'https://github.com/floserdev/portfolio',
    highlights: [
      'Fully responsive with tailored layouts for mobile, tablet, and desktop',
      'Theme-aware components with subtle motion powered by Framer Motion',
      'Optimized image delivery through Next.js built-in tooling',
      'Dynamic content sourced from MDX for blogs and project case studies',
    ],
    role: 'I led the design, implementation, and deployment. That included component architecture, content structure, automated image optimization, and deployment pipelines.',
  },
  {
    slug: 'discord-bot-website',
    title: 'Discord Bot Website',
    type: 'Web Application',
    image: '/Presence.png',
    description: 'A sleek landing page for a Discord bot with live stats and a modern dashboard.',
    longDescription: 'Built to showcase the bot\'s features with real-time data, an invite flow, and a clean command reference. Designed to convert visitors into active users.',
    technologies: ['Next.js', 'Tailwind CSS', 'Discord API', 'TypeScript'],
    liveUrl: 'https://presencebot.now.sh',
    githubUrl: 'https://github.com/floserdev',
    highlights: [
      'Live bot stats pulled from Discord API on each request',
      'Responsive command list with category filtering',
      'One-click invite flow with permission scopes',
      'Deployed on Vercel with edge caching for fast global load times',
    ],
    role: 'Designed and developed the entire site from scratch, including API integration, UI components, and deployment configuration.',
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug) ?? null;
}