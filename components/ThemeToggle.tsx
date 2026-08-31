'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

const SUN_PATH = 'M70 49.5C70 60.8218 60.8218 70 49.5 70C38.1782 70 29 60.8218 29 49.5C29 38.1782 38.1782 29 49.5 29C60 29 69.5 38 70 49.5Z';
const MOON_PATH = 'M70 49.5C70 60.8218 60.8218 70 49.5 70C38.1782 70 29 60.8218 29 49.5C29 38.1782 38.1782 29 49.5 29C39 45 49.5 59.5 70 49.5Z';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return <div className="w-9 h-9" />;

  const isDark = resolvedTheme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="group relative flex items-center justify-center w-9 h-9 rounded-xl text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-zinc-200/60 dark:hover:bg-neutral-800/50 transition-all duration-200 hover:-translate-y-1.5 active:scale-95"
      aria-label="Toggle theme"
    >
      <svg width="20" height="20" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g
          style={{
            transition: 'all 0.4s ease-out',
            opacity: isDark ? 0 : 1,
            transform: isDark ? 'scale(0) rotate(-45deg)' : 'scale(1) rotate(0deg)',
          }}
          className="stroke-[6px] stroke-current group-hover:text-amber-500"
          strokeLinecap="round"
        >
          <path d="M50 2V11" />
          <path d="M85 15L78 22" />
          <path d="M98 50H89" />
          <path d="M85 85L78 78" />
          <path d="M50 98V89" />
          <path d="M23 78L16 84" />
          <path d="M11 50H2" />
          <path d="M23 23L16 16" />
        </g>
        <path
          d={isDark ? MOON_PATH : SUN_PATH}
          fill="currentColor"
          fillOpacity={isDark ? 0.35 : 0.2}
          stroke="currentColor"
          strokeWidth="4"
          style={{
            transformOrigin: '50% 50%',
            transformBox: 'fill-box' as React.CSSProperties['transformBox'],
            transition: 'all 0.4s ease-out',
            transform: isDark ? 'scale(1.8) rotate(-360deg)' : 'scale(1) rotate(0deg)',
          }}
        />
      </svg>
      <span className="absolute -top-10 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 bg-zinc-100/90 dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-neutral-800/50 text-[11px] font-medium text-neutral-800 dark:text-neutral-300 px-2 py-1 rounded-md transition-all duration-150 pointer-events-none tracking-wide shadow-md backdrop-blur-md">
        Theme
      </span>
    </button>
  );
}