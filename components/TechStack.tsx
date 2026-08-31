const CARD = 'bg-white dark:bg-[#111111] h-[40px] rounded-lg p-3 flex items-center gap-3 text-sm transition-all duration-300 ease-out border border-zinc-200/60 dark:border-transparent hover:bg-zinc-100 dark:hover:bg-[#161616] hover:scale-[1.04] hover:shadow-md dark:hover:shadow-black/40 cursor-default';

const STACK = [
  { icon: 'devicon-html5-plain',       color: 'text-orange-600 dark:text-white',  label: 'HTML'       },
  { icon: 'devicon-css3-plain',        color: 'text-blue-600 dark:text-white',    label: 'CSS'        },
  { icon: 'devicon-javascript-plain',  color: 'text-amber-500 dark:text-white',   label: 'JavaScript' },
  { icon: 'devicon-typescript-plain',  color: 'text-blue-500 dark:text-white',    label: 'TypeScript' },
  { icon: 'devicon-react-original',    color: 'text-cyan-500 dark:text-white',    label: 'React'      },
  { icon: 'devicon-nextjs-original',   color: 'text-neutral-900 dark:text-white', label: 'Next.js'    },
  { icon: 'devicon-tailwindcss-plain', color: 'text-cyan-400 dark:text-white',    label: 'Tailwind'   },
  { icon: 'devicon-express-original',  color: 'text-neutral-800 dark:text-white', label: 'Express.js' },
  { icon: 'devicon-mongodb-plain',     color: 'text-emerald-500 dark:text-white', label: 'MongoDB'    },
  { icon: null,                        color: 'text-neutral-800 dark:text-white', label: 'Prisma'     },
  { icon: 'devicon-python-plain',      color: 'text-blue-500 dark:text-white',    label: 'Python'     },
  { icon: 'devicon-cplusplus-plain',   color: 'text-sky-600 dark:text-white',     label: 'C++'        },
];

export function TechStack() {
  return (
    <div className="mt-16">
      <h2 className="font-semibold tracking-tight text-lg mb-6 text-neutral-900 dark:text-white">
        Tech Stack
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {STACK.map(({ icon, color, label }) => (
          <div key={label} className={CARD}>
            {icon
              ? <i className={`${icon} text-xl ${color} shrink-0`} />
              : <span className="text-xl text-neutral-800 dark:text-white shrink-0">▲</span>
            }
            <span className="font-medium text-neutral-600 dark:text-neutral-400">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}