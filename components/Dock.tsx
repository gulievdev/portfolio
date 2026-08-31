'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';
import { Home, BookOpen, Briefcase, Mail, BarChart2 } from 'lucide-react';
import { FaGithub, FaDiscord, FaSpotify, FaHouse, FaBook, FaBriefcase, FaEnvelope } from 'react-icons/fa6';
import { useLanyard } from '@/contexts/LanyardContext';
import { ThemeToggle } from './ThemeToggle';
import { BlurFade } from './BlurFade';

function formatTime(ms: number) {
  if (ms < 0) ms = 0;
  const total = Math.floor(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

const STATUS_CONFIG = {
  online:  { text: 'Online',         color: '#10b981' },
  idle:    { text: 'Idle',           color: '#f59e0b' },
  dnd:     { text: 'Do Not Disturb', color: '#f43f5e' },
  offline: { text: 'Offline',        color: '#a1a1aa' },
};

const TOOLTIP = 'absolute -top-10 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 bg-zinc-100/90 dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-neutral-800/50 text-[11px] font-medium text-neutral-800 dark:text-neutral-300 px-2 py-1 rounded-md transition-all duration-150 pointer-events-none tracking-wide shadow-md backdrop-blur-md';
const BTN   = 'group relative flex items-center justify-center w-9 h-9 md:w-9 md:h-9 sm:w-8 sm:h-8 rounded-xl text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-zinc-200/60 dark:hover:bg-neutral-800/50 transition-all duration-200 hover:-translate-y-1.5 active:scale-95';

function DockBtn({ href, label, icon, external }: { href: string; label: string; icon: ReactNode; external?: boolean }) {
  return (
    <a href={href} className={BTN} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {icon}
      <span className={TOOLTIP}>{label}</span>
    </a>
  );
}

function Divider() {
  return <div className="w-[1px] h-5 bg-zinc-300 dark:bg-neutral-800/80 mx-0.5" />;
}

export function Dock() {
  const data = useLanyard();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [spotifyProgress, setSpotifyProgress] = useState(0);
  const [spotifyCurrent, setSpotifyCurrent]   = useState('0:00');
  const [spotifyTotal,   setSpotifyTotal]     = useState('0:00');

  useEffect(() => {
    if (data?.listening_to_spotify && data.spotify) {
      const { start, end } = data.spotify.timestamps;
      const tick = () => {
        const now  = Date.now();
        const dur  = end - start;
        const cur  = now - start;
        const pct  = Math.min((cur / dur) * 100, 100);
        setSpotifyProgress(pct);
        setSpotifyCurrent(formatTime(cur));
        setSpotifyTotal(formatTime(dur));
        if (pct >= 100 && intervalRef.current) clearInterval(intervalRef.current);
      };
      tick();
      intervalRef.current = setInterval(tick, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setSpotifyProgress(0);
      setSpotifyCurrent('0:00');
      setSpotifyTotal('0:00');
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data?.listening_to_spotify, data?.spotify?.timestamps?.start]);

  const status    = data?.discord_status ?? 'offline';
  const statusCfg = STATUS_CONFIG[status as keyof typeof STATUS_CONFIG] ?? STATUS_CONFIG.offline;
  const isOnDiscord = status !== 'offline';
  const isOnSpotify = !!data?.listening_to_spotify;
  const customActivity = data?.activities?.find((a) => a.type === 0);

  const getAvatarUrl = (id: string, avatar: string) => {
    const ext = avatar.startsWith('a_') ? 'gif' : 'png';
    return `https://cdn.discordapp.com/avatars/${id}/${avatar}.${ext}?size=64`;
  };

  return (
    <div className="fixed bottom-3 md:bottom-6 left-1/2 -translate-x-1/2 z-50">
      <BlurFade delay={0.25} direction="up">
        <div className="dock-glass flex items-center gap-1.5 md:gap-2.5 px-2.5 md:px-4 py-1.5 md:py-2.5 rounded-full border border-zinc-300/50 dark:border-neutral-800/60 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.15)] dark:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.7)]">

        <div className="flex items-center gap-1.5 md:gap-2.5">
<DockBtn href="/"         label="Home"     icon={<FaHouse                size={17} className="md:w-[17px] md:h-[17px] w-[15px] h-[15px]" />} />
<DockBtn href="/blogs"    label="Blogs"    icon={<FaBook                 size={17} className="md:w-[17px] md:h-[17px] w-[15px] h-[15px]" />} />
<DockBtn href="/projects" label="Projects" icon={<FaBriefcase            size={17} className="md:w-[17px] md:h-[17px] w-[15px] h-[15px]" />} />
        </div>

        <Divider />

        <div className="flex items-center gap-1.5 md:gap-2.5">

          <DockBtn href="https://github.com/floserdev" label="GitHub" icon={<FaGithub size={19} className="md:w-[19px] md:h-[19px] w-[16px] h-[16px]" />} external />

          <a href="https://discord.com/users/1009413946270285854" className={BTN}>
            <FaDiscord size={21} className={`${isOnDiscord ? 'text-[#5865F2]' : ''} md:w-[21px] md:h-[21px] w-[17px] h-[17px]`} />
            <div className="absolute bottom-[48px] left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 bg-zinc-100/80 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-neutral-800/50 p-3 rounded-2xl transition-all duration-200 pointer-events-none shadow-2xl flex flex-col gap-2.5 min-w-[220px] backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 bg-zinc-200 dark:bg-neutral-900 border border-zinc-300/50 dark:border-neutral-800/40">
                  {data?.discord_user?.avatar && (
                    <img
                      src={getAvatarUrl(data.discord_user.id, data.discord_user.avatar)}
                      alt={data.discord_user.username}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-sm font-[500] text-neutral-900 dark:text-white tracking-wide">
                    {data?.discord_user?.global_name ?? data?.discord_user?.username ?? 'Discord'}
                  </span>
                  <span className="text-[12px] font-[550] mt-0.5" style={{ color: statusCfg.color }}>
                    {statusCfg.text}
                  </span>
                </div>
              </div>
              {customActivity && (
                <div className="border-t border-zinc-300/60 dark:border-neutral-800/40 pt-2 flex items-center gap-2">
                  {customActivity.name === 'Visual Studio Code'
                    ? <i className="devicon-vscode-plain text-[#007ACC] text-[16px] shrink-0" />
                    : <BarChart2 size={16} className="text-neutral-500 dark:text-neutral-400 shrink-0" />
                  }
                  <span className="text-[12px] text-neutral-700 dark:text-neutral-300 truncate font-medium">
                    {customActivity.name}{customActivity.details ? `: ${customActivity.details}` : ''}
                  </span>
                </div>
              )}
            </div>
          </a>

          <a href="https://spotify.com/floserdev" className={BTN}>
            <FaSpotify size={19} className={`${isOnSpotify ? 'text-[#1DB954]' : ''} md:w-[19px] md:h-[19px] w-[16px] h-[16px]`} />
            <div className="absolute bottom-[48px] left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 bg-zinc-100/80 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-neutral-800/50 p-3 rounded-2xl transition-all duration-200 pointer-events-none shadow-2xl flex flex-col gap-2 min-w-[240px] backdrop-blur-xl">
              <div className="flex items-center justify-between w-full gap-3">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  {isOnSpotify && data?.spotify?.album_art_url && (
                    <img
                      src={data.spotify.album_art_url}
                      alt="Album art"
                      className="w-10 h-10 rounded-lg shrink-0 object-cover border border-zinc-300/50 dark:border-neutral-800/40 shadow-sm"
                    />
                  )}
                  <div className="flex flex-col text-left overflow-hidden">
                    <span className="text-sm font-[500] text-neutral-900 dark:text-white truncate tracking-wide">
                      {isOnSpotify ? data?.spotify?.song : 'Not Listening'}
                    </span>
                    <span className="text-[12px] font-[550] text-neutral-500 dark:text-neutral-400 truncate mt-0.5">
                      {isOnSpotify ? data?.spotify?.artist?.replaceAll('; ', ', ') : 'Spotify'}
                    </span>
                  </div>
                </div>
                {isOnSpotify && (
                  <div className="flex items-end gap-[2px] h-3 mb-[2px] shrink-0">
                    <span className="spotify-bar w-[2px] h-full bg-[#1DB954] rounded-full origin-bottom" />
                    <span className="spotify-bar w-[2px] h-full bg-[#1DB954] rounded-full origin-bottom" />
                    <span className="spotify-bar w-[2px] h-full bg-[#1DB954] rounded-full origin-bottom" />
                  </div>
                )}
              </div>
              {isOnSpotify && (
                <div className="flex items-center gap-2.5 border-t border-zinc-300/60 dark:border-neutral-800/40 pt-2 mt-1">
                  <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400 shrink-0 min-w-[24px] text-left">{spotifyCurrent}</span>
                  <div className="flex-1 bg-zinc-300/70 dark:bg-neutral-800/60 h-[4px] rounded-full overflow-hidden">
                    <div className="bg-[#1DB954] h-full rounded-full transition-all duration-1000 linear" style={{ width: `${spotifyProgress}%` }} />
                  </div>
                  <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400 shrink-0 min-w-[24px] text-right">{spotifyTotal}</span>
                </div>
              )}
            </div>
          </a>

<DockBtn href="mailto:contact@floser.me" label="Email" icon={<FaEnvelope size={17} className="md:w-[17px] md:h-[17px] w-[15px] h-[15px]" />} />
        </div>

        <Divider />

        <BlurFade delay={0}>
          <div className="flex items-center">
            <ThemeToggle />
          </div>
        </BlurFade>

      </div>
      </BlurFade>
    </div>
  );
}