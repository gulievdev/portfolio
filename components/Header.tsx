'use client';

import { useEffect, useState } from 'react';
import { useLanyard } from '@/contexts/LanyardContext';

const STATUS_CONFIG = {
  online: { bg: 'bg-emerald-500' },
  idle: { bg: 'bg-amber-500' },
  dnd: { bg: 'bg-rose-500' },
  offline: { bg: 'bg-zinc-400' },
};

export function Header() {
  const data = useLanyard();
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [avatarLoaded, setAvatarLoaded] = useState(false);

  useEffect(() => {
    if (data?.discord_user?.avatar && !avatarLoaded) {
      const { id, avatar } = data.discord_user;
      const isAnimated = avatar.startsWith('a_');
      const ext = isAnimated ? 'gif' : 'png';
      setAvatarUrl(
        `https://cdn.discordapp.com/avatars/${id}/${avatar}.${ext}?size=128`,
      );
    }
  }, [data?.discord_user?.avatar, avatarLoaded]);

  const status = data?.discord_status ?? 'offline';
  const statusConfig =
    STATUS_CONFIG[status as keyof typeof STATUS_CONFIG] ?? STATUS_CONFIG.offline;
  const showDot = !!data;

  return (
    <header className="mb-12 flex items-center justify-between">
      <div>
        <h1 className="font-[500] text-2xl text-neutral-900 dark:text-white">
          Ibrahim &apos;Guliev&apos; Guliyev
        </h1>
        <span
          className="animate-shiny inline-block mt-1 text-sm md:text-[15px] font-medium tracking-wide cursor-default select-none bg-clip-text text-transparent"
          style={{
            backgroundImage:
              'linear-gradient(to right, transparent, rgba(0,0,0,0.6), transparent), linear-gradient(to right, #52525b, #52525b)',
          }}
        >
          <span className="dark:hidden">Junior Full-Stack Developer</span>
          <span
            className="hidden dark:inline animate-shiny bg-clip-text text-transparent"
            style={{
              backgroundImage:
                'linear-gradient(to right, transparent, rgba(255,255,255,0.8), transparent), linear-gradient(to right, #a3a3a3, #a3a3a3)',
            }}
          >
            Junior Full-Stack Developer
          </span>
        </span>
      </div>

      <div className="relative shrink-0">
        <div className="relative w-[80px] h-[80px] md:w-22 md:h-22 rounded-full overflow-hidden border border-zinc-200 dark:border-neutral-800/80 shadow-sm flex items-center justify-center bg-zinc-100 dark:bg-neutral-900">
          {!avatarLoaded && (
            <svg
              className="w-full h-full text-zinc-400 bg-zinc-200 dark:text-neutral-700 dark:bg-neutral-900"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          )}
          {avatarUrl && (
            <img
              src={avatarUrl}
              alt={data?.discord_user?.username ?? 'Avatar'}
              className={`w-full h-full object-cover rounded-full transition-opacity duration-500 ${avatarLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setAvatarLoaded(true)}
            />
          )}
        </div>

        <div
          className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-zinc-50 dark:border-[#0a0a0a] transition-all duration-300 ${statusConfig.bg} ${showDot ? 'scale-100' : 'scale-0'}`}
        />
      </div>
    </header>
  );
}
