import Link from 'next/link';
import { FaChevronLeft, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import { Dock } from '@/components/Dock';
import { BLOGS } from '@/data/blogs';

export default function BlogsPage() {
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
          <h1 className="text-2xl font-semibold text-neutral-900 dark:text-white">Blogs</h1>
        </div>

        <div className="space-y-3">
          {BLOGS.map((blog) => (
            <div
              key={blog.slug}
              className="group relative block bg-white dark:bg-[#111111] rounded-lg py-[14px] px-[18px] border border-zinc-200/60 dark:border-zinc-800/40 select-none overflow-hidden"
            >
              <div className="pr-10 blur-[1.5px] opacity-60 dark:opacity-40 pointer-events-none">
                <h3 className="text-[19px] font-medium text-neutral-900 dark:text-white mt-0 mb-2 leading-snug">
                  {blog.title}
                </h3>
                <span className="text-neutral-400 dark:text-neutral-500 text-[13.5px]">
                  {blog.date}
                </span>
              </div>
              
              <div className="absolute top-1/2 right-5 -translate-y-1/2 opacity-30 pointer-events-none">
                <FaArrowUpRightFromSquare size={14} className="text-neutral-400 dark:text-neutral-500" />
              </div>

              <div className="absolute inset-0 bg-white/5 dark:bg-black/5 backdrop-blur-[3px] flex items-center justify-center transition-all duration-300">
                <div className="px-3 py-1 rounded-full bg-zinc-100/80 dark:bg-neutral-900/80 border border-zinc-200/50 dark:border-neutral-800/80 shadow-sm backdrop-blur-md">
                  <span className="text-[12px] font-medium tracking-wider uppercase text-neutral-600 dark:text-neutral-400">
                    Coming Soon
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </main>
      <Dock />
    </>
  );
}