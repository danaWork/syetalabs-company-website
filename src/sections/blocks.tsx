import Link from 'next/link';
import Image from 'next/image';

export type Accent = 'leaf' | 'sky';

const accentText: Record<Accent, string> = { leaf: 'text-leaf', sky: 'text-sky' };
const accentBg: Record<Accent, string> = {
  leaf: 'bg-leaf text-night hover:bg-white',
  sky: 'bg-sky text-night hover:bg-white',
};
const accentGlow: Record<Accent, string> = {
  leaf: 'radial-gradient(60% 60% at 75% 20%, rgba(4,212,66,0.22) 0%, rgba(4,212,66,0) 70%)',
  sky: 'radial-gradient(60% 60% at 75% 20%, rgba(58,168,255,0.25) 0%, rgba(58,168,255,0) 70%)',
};

export function Eyebrow({ children, accent = 'leaf', dark = false }: { children: React.ReactNode; accent?: Accent; dark?: boolean }) {
  return (
    <p className={`text-[13px] font-semibold tracking-[0.14em] uppercase ${dark ? accentText[accent] : accent === 'leaf' ? 'text-moss' : 'text-sky-deep'}`}>
      {children}
    </p>
  );
}

export function PrimaryButton({ href, children, accent = 'leaf' }: { href: string; children: React.ReactNode; accent?: Accent }) {
  return (
    <Link href={href} className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold transition ${accentBg[accent]}`}>
      {children}
      <span aria-hidden>&rarr;</span>
    </Link>
  );
}

export function GhostButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-semibold text-white transition hover:border-white hover:bg-white/5">
      {children}
    </Link>
  );
}

export function DarkHero({
  accent = 'leaf',
  eyebrow,
  title,
  lead,
  actions,
  aside,
}: {
  accent?: Accent;
  eyebrow: string;
  title: React.ReactNode;
  lead: string;
  actions: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-night text-white">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0" style={{ background: accentGlow[accent] }} />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pt-20 pb-24 sm:px-8 md:pt-28 md:pb-32 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <Eyebrow accent={accent} dark>{eyebrow}</Eyebrow>
          <h1 className="mt-6 text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.035em] sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl">{lead}</p>
          <div className="mt-10 flex flex-wrap gap-4">{actions}</div>
        </div>
        {aside && <div className="relative">{aside}</div>}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  accent = 'leaf',
  dark = false,
  center = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: string;
  accent?: Accent;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <Eyebrow accent={accent} dark={dark}>{eyebrow}</Eyebrow>}
      <h2 className={`mt-4 text-4xl leading-[1.08] font-semibold tracking-[-0.03em] sm:text-5xl ${dark ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
      {lead && <p className={`mt-5 text-lg leading-relaxed ${dark ? 'text-white/65' : 'text-ink-soft'}`}>{lead}</p>}
    </div>
  );
}

export function Stats({ items, dark = false }: { items: { value: string; label: string }[]; dark?: boolean }) {
  return (
    <dl className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl lg:grid-cols-4 ${dark ? 'bg-white/10' : 'bg-line'}`}>
      {items.map((s) => (
        <div key={s.label} className={`p-7 sm:p-8 ${dark ? 'bg-night-2' : 'bg-white'}`}>
          <dt className={`text-sm ${dark ? 'text-white/60' : 'text-ink-soft'}`}>{s.label}</dt>
          <dd className={`mt-2 text-4xl font-semibold tracking-tight sm:text-5xl ${dark ? 'text-white' : 'text-ink'}`}>{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function FeatureGrid({
  items,
  accent = 'leaf',
}: {
  items: { title: string; body: string; tags?: string[]; icon: React.ReactNode }[];
  accent?: Accent;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {items.map((f) => (
        <article key={f.title} className="group rounded-2xl border border-line bg-white p-8 transition hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-28px_rgba(7,26,33,0.35)]">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${accent === 'leaf' ? 'bg-leaf/12 text-moss' : 'bg-sky/12 text-sky-deep'}`}>
            {f.icon}
          </div>
          <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink">{f.title}</h3>
          <p className="mt-3 leading-relaxed text-ink-soft">{f.body}</p>
          {f.tags && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {f.tags.map((t) => (
                <li key={t} className="rounded-full bg-paper-deep px-3 py-1 text-xs font-medium text-ink-soft">{t}</li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
}

export function Process({
  steps,
  accent = 'leaf',
}: {
  steps: { title: string; body: string }[];
  accent?: Accent;
}) {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-7">
          <span className={`text-sm font-semibold ${accentText[accent]}`}>0{i + 1}</span>
          <h3 className="mt-4 text-lg font-semibold text-white">{s.title}</h3>
          <p className="mt-2 leading-relaxed text-white/60">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function ClosingCTA({
  title,
  lead,
  accent = 'leaf',
  topic = 'team',
}: {
  title: string;
  lead: string;
  accent?: Accent;
  topic?: string;
}) {
  return (
    <section className="bg-white px-5 py-24 sm:px-8">
      <div className="relative mx-auto max-w-[76rem] overflow-hidden rounded-3xl bg-night px-8 py-16 text-white sm:px-14 sm:py-20">
        <div className="pointer-events-none absolute inset-0" style={{ background: accentGlow[accent] }} />
        <div className="relative grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-4xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl">{title}</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">{lead}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <PrimaryButton href={`/contact?topic=${topic}`} accent={accent}>Talk to the founder</PrimaryButton>
              <GhostButton href="https://www.upwork.com/agencies/1372270430554996736/">Hire us on Upwork</GhostButton>
            </div>
          </div>
          <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white/10">
              <Image src="/assets/website-title.PNG" alt="" width={36} height={36} />
            </div>
            <div>
              <p className="font-semibold">Danushka Ariyarathne</p>
              <p className="text-sm text-white/60">Founder &amp; CEO, Syeta Labs</p>
              <p className="mt-2 text-sm text-white/70">Every first conversation is with the founder, not a sales team.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Small line icons, drawn here so the site carries no icon library. */
export const Icon = {
  team: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3.2" /><path d="M3 19c.8-3.2 3.2-5 6-5s5.2 1.8 6 5" /><circle cx="17" cy="9" r="2.4" /><path d="M16 14.2c2.4.2 4.2 1.8 5 4.8" /></svg>
  ),
  plus: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="10" cy="8" r="3.2" /><path d="M4 19c.8-3.2 3.2-5 6-5 1.4 0 2.6.4 3.6 1.1" /><path d="M18 14v6M15 17h6" /></svg>
  ),
  code: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" /></svg>
  ),
  spark: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18" /></svg>
  ),
  ledger: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></svg>
  ),
  chart: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20V4M4 20h16" /><path d="M8 15l3-4 3 2 5-6" /></svg>
  ),
  shield: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z" /><path d="M9 12l2 2 4-4" /></svg>
  ),
  coins: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="9" cy="7" rx="5" ry="2.5" /><path d="M4 7v5c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5V7" /><path d="M10 17c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-5c0-1.4-2.2-2.5-5-2.5" /></svg>
  ),
  globe: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" /></svg>
  ),
  megaphone: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10v4a1 1 0 0 0 1 1h3l6 4V5L7 9H4a1 1 0 0 0-1 1z" /><path d="M17 9a4 4 0 0 1 0 6" /></svg>
  ),
  chat: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></svg>
  ),
};
