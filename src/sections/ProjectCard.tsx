import Image from 'next/image';
import type { Project } from '@/data/projects';

type Size = 'wide' | 'large' | 'small';

const card: Record<Size, string> = {
  wide: 'sm:col-span-2 lg:col-span-6 lg:grid lg:grid-cols-3 lg:items-center lg:gap-x-10',
  large: 'lg:col-span-3',
  small: 'lg:col-span-2',
};
const frame: Record<Size, string> = {
  wide: 'aspect-[19/10] lg:col-span-2',
  large: 'aspect-[4/3] lg:aspect-[16/10]',
  small: 'aspect-[4/3]',
};
const heading: Record<Size, string> = {
  wide: 'mt-6 text-2xl lg:mt-0 lg:text-3xl',
  large: 'mt-6 text-2xl',
  small: 'mt-6 text-xl',
};

export function ProjectCard({ project, size = 'small' }: { project: Project; size?: Size }) {
  return (
    <article className={card[size]}>
      <div className={`relative overflow-hidden rounded-2xl border border-line bg-paper-deep ${frame[size]}`}>
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          unoptimized
          className="object-cover"
          style={{ objectPosition: project.position }}
        />
      </div>
      <div>
        <h3 className={`font-semibold tracking-tight text-ink ${heading[size]}`}>{project.name}</h3>
        <p className="mt-2 max-w-prose leading-relaxed text-ink-soft">{project.summary}</p>
        {project.builtWith && <p className="mt-3 text-sm font-medium text-ink">Built with {project.builtWith}</p>}
        {project.link && (
          <a
            href={project.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block font-semibold text-moss underline decoration-moss/30 underline-offset-4 transition hover:decoration-moss"
          >
            {project.link.label}
          </a>
        )}
      </div>
    </article>
  );
}
