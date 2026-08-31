'use client';

import Link from 'next/link';
import { useRef, useCallback } from 'react';
import { ChevronRight } from 'lucide-react';
import { PROJECTS } from '@/data/projects';

function TiltCard({
  slug,
  title,
  type,
  image,
}: (typeof PROJECTS)[number]) {
  const cardRef = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((centerY - y) / centerY) * 8;
      const rotateY = ((x - centerX) / centerX) * 8;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    },
    [],
  );

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform =
      'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
  }, []);

  return (
    <Link
      ref={cardRef}
      href={`/projects/${slug}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="project-tilt-card group bg-white dark:bg-[#111111] block no-underline rounded-2xl p-4 border border-zinc-200/60 dark:border-transparent transition-all duration-150 ease-out hover:shadow-xl dark:hover:shadow-black/50"
    >
      <div className="tilt-inner">
        <div className="bg-zinc-100 dark:bg-[#1a1a1a] rounded-xl overflow-hidden mb-4 h-auto flex items-center justify-center">
          <img
            src={image}
            alt={title}
            className="w-full max-h-full max-w-full object-contain"
          />
        </div>
        <div>
          <h3 className="text-lg font-medium text-neutral-900 dark:text-white mb-0.5">
            {title}
          </h3>
          <p className="text-neutral-500 dark:text-[#787878] text-sm font-medium">
            {type}
          </p>
        </div>
      </div>
    </Link>
  );
}

export function Projects() {
  return (
    <div className="mt-20">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-semibold tracking-tight text-lg text-neutral-900 dark:text-white">
          Projects
        </h2>
        <Link
          href="/projects"
          className="group/more flex items-center gap-1 text-neutral-600 dark:text-[#d1d5db] text-[15px] no-underline"
        >
          <span className="font-medium underline decoration-neutral-400 dark:decoration-[#9ca3af] underline-offset-4 group-hover/more:decoration-neutral-900 dark:group-hover/more:decoration-[#d1d5db] transition-all duration-200">
            view all projects
          </span>
          <ChevronRight size={20} className="shrink-0 text-neutral-400 dark:text-[#6b7280] group-hover/more:translate-x-0.5 transition-transform duration-200" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PROJECTS.map((project) => (
          <TiltCard key={project.slug} {...project} />
        ))}
      </div>
    </div>
  );
}
