import type { Metadata } from 'next';
import Header from '@/components/Header';
import { caseStudies } from '@/data/caseStudies';
import { CaseStudyFeature } from '@/sections/CaseStudyFeature';
import { ClosingCTA } from '@/sections/blocks';

export const metadata: Metadata = {
  title: 'Case studies',
  description: 'Projects delivered by Syeta Labs: what the client needed, what our team built and who did what.',
};

export default function CaseStudiesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-night pt-20 pb-44 text-white md:pt-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h1 className="max-w-3xl text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.035em] sm:text-6xl">Case studies</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl">
              What the client needed, what our team built, and who did what.
            </p>
          </div>
        </section>
        <section>
          <div className="mx-auto -mt-28 grid max-w-7xl gap-10 px-5 sm:px-8">
            {caseStudies.map((s) => <CaseStudyFeature key={s.href} study={s} headingLevel="h2" />)}
          </div>
        </section>
        <ClosingCTA topic="build" title="Have a project in mind?" lead="Tell us what you want to build or improve. You'll speak directly with our founder." />
      </main>
    </>
  );
}
