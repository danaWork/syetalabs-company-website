/* One titled block of a case study page. */
export function Chapter({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-5 border-t border-line py-12 md:py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
      <h2 className="text-3xl leading-tight font-semibold tracking-[-0.03em] text-ink">{title}</h2>
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-ink-soft">{children}</div>
    </section>
  );
}
