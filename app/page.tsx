import { Header } from '@/components/Header';
import { About } from '@/components/About';
import { TechStack } from '@/components/TechStack';
import { Blogs } from '@/components/Blogs';
import { Projects } from '@/components/Projects';
import { Dock } from '@/components/Dock';
import { BlurFade } from '@/components/BlurFade';

export default function Home() {
  return (
    <>
      <main className="max-w-2xl mx-auto px-6 pt-24 pb-12">
        <BlurFade delay={0}>
          <Header />
        </BlurFade>
        <BlurFade delay={0.05}>
          <About />
        </BlurFade>
        <BlurFade delay={0.1}>
          <TechStack />
        </BlurFade>
        <BlurFade delay={0.15}>
          <Blogs />
        </BlurFade>
        <BlurFade delay={0.2}>
          <Projects />
        </BlurFade>
      </main>

      <Dock />
    </>
  );
}
