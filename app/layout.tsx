import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import './globals.css';
import { LanyardProvider } from '@/contexts/LanyardContext';
import { LenisProvider } from '@/components/LenisProvider';

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
});

export const metadata: Metadata = {
  title: "Ibrahim 'Floser' Guliyev - Portfolio",
  description: 'Junior Full-Stack Developer from Azerbaijan.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.15.1/devicon.min.css"
        />
      </head>
      <body className={`${geist.variable} font-sans min-h-screen antialiased selection:bg-neutral-200 dark:selection:bg-neutral-800 bg-zinc-50 text-neutral-900 dark:bg-[#0a0a0a] dark:text-white pb-32`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange={false}>
          <LanyardProvider>
            <LenisProvider />
            {children}
          </LanyardProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}