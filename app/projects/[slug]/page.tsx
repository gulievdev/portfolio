import { notFound } from 'next/navigation';
import Link from 'next/link';
import { FaChevronLeft, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import { FaGithub } from 'react-icons/fa6';
import { getProject, PROJECTS } from '@/data/projects';
import { Dock } from '@/components/Dock';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <main className="max-w-2xl mx-auto px-6 pt-24 pb-12">

        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <Link
              href="/projects"
              className="flex items-center justify-center w-9 h-9 rounded-full border border-zinc-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:border-zinc-400 dark:hover:border-neutral-600 transition-all duration-200 shrink-0"
            >
              <FaChevronLeft size={13} />
            </Link>
            <h1 className="text-xl font-semibold text-neutral-900 dark:text-white leading-tight">
              {project.title}
            </h1>
          </div>
          <span className="text-sm text-neutral-500 dark:text-neutral-400 shrink-0 mt-1">
            {project.type}
          </span>
        </div>

        <div className="bg-zinc-100 dark:bg-[#111111] border border-zinc-200/60 dark:border-neutral-800/40 rounded-2xl overflow-hidden mb-6">
          <img
            src={project.image}
            alt={project.title}
            className="w-full object-contain"
          />
        </div>

        <p className="text-[15.5px] leading-7 text-neutral-600 dark:text-neutral-400 mb-8">
          {project.description}
        </p>

        <div className="mb-8">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-white mb-3">
            Technologies Used
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-[13px] font-medium rounded-full bg-zinc-100 dark:bg-[#111111] border border-zinc-200/80 dark:border-neutral-800/60 text-neutral-700 dark:text-neutral-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {(project.liveUrl || project.githubUrl) && (
          <div className="flex items-center gap-5 mb-8">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[14px] font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors duration-200"
              >
                <FaArrowUpRightFromSquare size={12} />
                Live Site
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[14px] font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors duration-200"
              >
                <FaGithub size={14} />
                GitHub
              </a>
            )}
          </div>
        )}

        <p className="text-[15.5px] leading-7 text-neutral-600 dark:text-neutral-400 mb-10">
          {project.longDescription}
        </p>

        <div className="mb-10">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
            Highlights
          </h2>
          <ul className="space-y-2.5">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[15px] leading-6 text-neutral-600 dark:text-neutral-400">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-600 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
            Role &amp; Responsibilities
          </h2>
          <p className="text-[15.5px] leading-7 text-neutral-600 dark:text-neutral-400">
            {project.role}
          </p>
        </div>

      </main>
      <Dock />
    </>
  );
}