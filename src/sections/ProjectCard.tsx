import Image from 'next/image';
import type { Project } from '@/data/projects';

export function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <article className={large ? 'sm:col-span-1 lg:col-span-3' : 'lg:col-span-2'}>
      <div className={`relative overflow-hidden rounded-2xl border border-line bg-paper-deep ${large ? 'aspect-[4/3] lg:aspect-[16/10]' : 'aspect-[4/3]'}`}>
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          unoptimized
          className="object-cover"
          style={{ objectPosition: project.position }}
        />
      </div>
      <h3 className={`mt-6 font-semibold tracking-tight text-ink ${large ? 'text-2xl' : 'text-xl'}`}>{project.name}</h3>
      <p className="mt-2 max-w-prose leading-relaxed text-ink-soft">{project.summary}</p>
      <p className="mt-3 text-sm font-medium text-ink">Built with {project.builtWith}</p>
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
    </article>
  );
}
