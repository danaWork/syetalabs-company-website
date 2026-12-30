import Image from 'next/image';
import Link from 'next/link';
import { caseStudies, type CaseStudy } from '@/data/caseStudies';

/* One case study as a wide link. Used on the list page and as a teaser on other pages. */
export function CaseStudyFeature({ study = caseStudies[0], headingLevel = 'h3' }: { study?: CaseStudy; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  return (
    <Link href={study.href} className="group grid overflow-hidden rounded-3xl border border-line bg-white lg:grid-cols-[1.05fr_1fr]">
      <div className="relative aspect-[4/3] lg:aspect-auto" style={{ background: study.ground }}>
        <Image src={study.image.src} alt={study.image.alt} fill unoptimized className="object-cover object-top" />
      </div>
      <div className="flex flex-col p-8 sm:p-11">
        <p className="text-[15px] font-medium text-ink-soft">{study.client}</p>
        <Heading className="mt-3 text-3xl leading-tight font-semibold tracking-[-0.03em] text-ink">{study.title}</Heading>
        <p className="mt-4 leading-relaxed text-ink-soft">{study.summary}</p>
        <dl className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-3">
          {study.facts.map((f) => (
            <div key={f.label}>
              <dt className="text-sm text-ink-soft">{f.label}</dt>
              <dd className="mt-1 font-medium text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
        <span className="mt-9 font-semibold text-moss underline decoration-moss/30 underline-offset-4 transition group-hover:decoration-moss">
          Read the case study
        </span>
      </div>
    </Link>
  );
}
