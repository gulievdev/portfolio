import Link from 'next/link';
import { ChevronRight, ArrowUpRight } from 'lucide-react';
import { BLOGS } from '@/data/blogs';

export function Blogs() {
  return (
    <div className="mt-20">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-semibold tracking-tight text-lg text-neutral-900 dark:text-white">Latest Blogs</h2>
        <Link href="/blogs" className="group/more flex items-center gap-1 text-neutral-600 dark:text-[#d1d5db] text-[15px] no-underline">
          <span className="font-medium underline decoration-neutral-400 dark:decoration-[#9ca3af] underline-offset-4 group-hover/more:decoration-neutral-900 dark:group-hover/more:decoration-[#d1d5db] transition-all duration-200">
            view more blogs
          </span>
          <ChevronRight size={20} className="shrink-0 text-neutral-400 dark:text-[#6b7280] group-hover/more:translate-x-0.5 transition-transform duration-200" />
        </Link>
      </div>
      
      <div className="space-y-3">
        {BLOGS.map((blog) => (
          <div 
            key={blog.slug} 
            className="group relative block rounded-lg bg-white dark:bg-[#111111] py-[14px] px-[18px] border border-zinc-200/60 dark:border-zinc-800/40 select-none overflow-hidden"
          >
            <div className="pr-10 blur-[1.5px] opacity-60 dark:opacity-40 pointer-events-none">
              <h3 className="text-[18.5px] font-medium text-neutral-900 dark:text-white mt-0 mb-1 truncate">{blog.title}</h3>
              <p className="text-neutral-500 dark:text-neutral-400 text-[15px] leading-[1.5] mt-0 mb-1.5 line-clamp-2">{blog.description}</p>
              <span className="text-neutral-400 dark:text-neutral-500 text-[13.8px]">{blog.date}</span>
            </div>
            
            <div className="absolute top-1/2 right-6 -translate-y-1/2 w-6 h-6 flex items-center justify-center opacity-30 pointer-events-none">
              <ArrowUpRight size={22} className="stroke-neutral-600 dark:stroke-[#d1d5db]" />
            </div>

            <div className="absolute inset-0 bg-white/10 dark:bg-black/5 backdrop-blur-[3px] flex items-center justify-center transition-all duration-300">
              <div className="px-3 py-1 rounded-full bg-zinc-100/80 dark:bg-neutral-900/80 border border-zinc-200/50 dark:border-neutral-800/80 shadow-sm backdrop-blur-md">
                <span className="text-[12px] font-medium tracking-wider uppercase text-neutral-600 dark:text-neutral-400">
                  Coming Soon
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}