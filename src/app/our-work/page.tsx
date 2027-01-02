import type { Metadata } from 'next';
import Header from '@/components/Header';
import { caseStudies } from '@/data/caseStudies';
import { projects } from '@/data/projects';
import { CaseStudyFeature } from '@/sections/CaseStudyFeature';
import { ClosingCTA } from '@/sections/blocks';
import { ProjectCard } from '@/sections/ProjectCard';

export const metadata: Metadata = {
  title: 'Our work',
  description: 'Case studies and projects from Syeta Labs: mobile apps, websites, platforms and AI products, and what we built them with.',
  alternates: { canonical: '/our-work' },
};

export default function OurWorkPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-night pt-20 pb-44 text-white md:pt-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h1 className="max-w-3xl text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.035em] sm:text-6xl">Our work</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl">
              Case studies first, then more of the apps, websites and platforms we have built.
            </p>
          </div>
        </section>
        <section>
          <div className="mx-auto -mt-28 grid max-w-7xl gap-10 px-5 sm:px-8">
            {caseStudies.map((s) => <CaseStudyFeature key={s.href} study={s} headingLevel="h2" />)}
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 md:pt-32">
          <h2 className="text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-ink sm:text-5xl">More projects</h2>
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-6">
            {projects.map((p, i) => <ProjectCard key={p.name} project={p} size={i === 0 ? 'wide' : i < 3 ? 'large' : 'small'} />)}
          </div>
        </section>
        <ClosingCTA topic="build" title="Have a project in mind?" lead="Tell us what you want to build or improve. You'll speak directly with our founder." />
      </main>
    </>
  );
}
