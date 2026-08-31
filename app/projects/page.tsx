'use client';

import Link from 'next/link';
import { useRef, useCallback } from 'react';
import { FaChevronLeft } from 'react-icons/fa6';
import { Dock } from '@/components/Dock';
import { PROJECTS } from '@/data/projects';

function TiltCard({ slug, title, type, image }: (typeof PROJECTS)[number]) {
  const cardRef = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x  = e.clientX - rect.left;
    const y  = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((cy - y) / cy) * 8;
    const rotY = ((x - cx) / cx) * 8;
    card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (cardRef.current)
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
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
        <div className="bg-zinc-100 dark:bg-[#1a1a1a] rounded-xl overflow-hidden mb-4 flex items-center justify-center">
          <img src={image} alt={title} className="w-full object-contain" />
        </div>
        <h3 className="text-lg font-medium text-neutral-900 dark:text-white mb-0.5">{title}</h3>
        <p className="text-neutral-500 dark:text-[#787878] text-sm font-medium">{type}</p>
      </div>
    </Link>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <main className="max-w-2xl mx-auto px-6 pt-24 pb-12">

        <div className="flex items-center gap-3 mb-8">
          <Link
            href="/"
            className="flex items-center justify-center w-9 h-9 rounded-full border border-zinc-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:border-zinc-400 dark:hover:border-neutral-600 transition-all duration-200"
          >
            <FaChevronLeft size={13} />
          </Link>
          <h1 className="text-2xl font-semibold text-neutral-900 dark:text-white">Projects</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PROJECTS.map((p) => (
            <TiltCard key={p.slug} {...p} />
          ))}
        </div>

      </main>
      <Dock />
    </>
  );
}