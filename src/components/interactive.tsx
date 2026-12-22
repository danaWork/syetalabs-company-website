'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { remoteFunctions } from '@/data/company';

function useInView<T extends Element>(threshold = 0.35) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setInView(true), io.disconnect()), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/* Counts a number like "50+" or "100%" up once it scrolls into view. Years stay as they are. */
export function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\d+)(.*)$/);
  const target = m ? Number(m[1]) : 0;
  const suffix = m ? m[2] : '';
  const animatable = !!m;
  const isYear = target > 1900 && target < 2100;
  const [ref, inView] = useInView<HTMLSpanElement>(0.6);
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    if (!inView || !animatable || isYear || prefersReducedMotion()) return;
    const start = performance.now();
    const dur = 1100;
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / dur);
      setN(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, isYear, animatable]);
  return (
    <span ref={ref} className="tabular-nums">
      {n === null ? value : `${n}${suffix}`}
    </span>
  );
}

/* Pick the functions you need and see your team take shape. */
export function TeamBuilder() {
  const [team, setTeam] = useState<Record<string, number>>({ 'Software engineering': 2, 'Customer support': 1 });
  const picked = Object.entries(team).filter(([, c]) => c > 0);
  const total = picked.reduce((a, [, c]) => a + c, 0);
  const toggle = (name: string) => setTeam((t) => ({ ...t, [name]: t[name] ? 0 : 1 }));
  const bump = (name: string, d: number) => setTeam((t) => ({ ...t, [name]: Math.max(0, Math.min(20, (t[name] || 0) + d)) }));
  const query = encodeURIComponent(picked.map(([k, c]) => `${k} (${c})`).join(', '));

  return (
    <div className="mt-14 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line xl:grid-cols-3" aria-label="Choose the functions you need">
        {remoteFunctions.map((f) => {
          const on = (team[f.name] || 0) > 0;
          return (
            <li key={f.name} className="bg-white">
              <button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(f.name)}
                className={`flex h-full w-full items-start gap-3 p-3.5 text-left sm:p-5 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-moss ${on ? 'bg-leaf/10' : 'hover:bg-paper-deep'}`}
              >
                <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs font-bold ${on ? 'border-moss bg-moss text-white' : 'border-ink/25 text-transparent'}`} aria-hidden>
                  ✓
                </span>
                <span>
                  <span className="block text-[15px] leading-snug font-semibold text-ink sm:text-base">{f.name}</span>
                  <span className="mt-1 hidden text-sm leading-relaxed text-ink-soft sm:block">{f.detail}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <aside className="flex flex-col rounded-2xl bg-night p-6 text-white sm:p-8 lg:sticky lg:top-32 lg:self-start" aria-live="polite">
        <p className="text-sm text-white/60">Your remote team</p>
        <p className="mt-1 text-3xl font-semibold tracking-tight">
          {total === 0 ? 'Pick a function to start' : `${total} ${total === 1 ? 'person' : 'people'}`}
        </p>
        <ul className="mt-6 space-y-2">
          {picked.map(([name, count]) => (
            <li key={name} className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.06] px-4 py-2.5">
              <span className="text-sm">{name}</span>
              <span className="flex items-center gap-1">
                <button type="button" onClick={() => bump(name, -1)} aria-label={`One fewer for ${name}`} className="h-7 w-7 rounded-full bg-white/10 hover:bg-white/20">−</button>
                <span className="w-6 text-center text-sm tabular-nums">{count}</span>
                <button type="button" onClick={() => bump(name, 1)} aria-label={`One more for ${name}`} className="h-7 w-7 rounded-full bg-white/10 hover:bg-white/20">+</button>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm leading-relaxed text-white/60">
          Every team comes with a senior lead and a direct line to the founder.
        </p>
        <Link
          href={total ? `/contact?topic=remote&team=${query}` : '/contact?topic=remote'}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-leaf px-6 py-3.5 font-semibold text-night transition hover:bg-white"
        >
          {total ? 'Ask for this team' : 'Tell us what you need'}
        </Link>
      </aside>
    </div>
  );
}

const chat: { mine?: boolean; text: string }[] = [
  { text: 'Hi, do you have chocolate cake for tomorrow? 1kg' },
  { mine: true, text: 'Yes! A 1kg chocolate cake is Rs. 4,200. Would you like a message on it?' },
  { text: '“Happy birthday Amma” please. Pick up at 5' },
  { mine: true, text: 'Confirmed for tomorrow, 5 pm. We’ll send you a reminder in the morning.' },
];

/* The WhatsApp assistant demo: plays the conversation when it comes into view. */
export function ChatDemo() {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setShown(chat.length);
      return;
    }
    setShown(0);
    const timers: number[] = [];
    let t = 400;
    chat.forEach((m, i) => {
      if (m.mine) {
        timers.push(window.setTimeout(() => setTyping(true), t));
        t += 1300;
      }
      timers.push(window.setTimeout(() => { setTyping(false); setShown(i + 1); }, t));
      t += m.mine ? 1200 : 1500;
    });
    return () => timers.forEach(clearTimeout);
  }, [inView, run]);

  return (
    <div ref={ref} className="mx-auto w-full max-w-sm">
      <div className="rounded-[1.6rem] border border-white/10 bg-[#efeae2] p-4 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]" aria-label="Example WhatsApp conversation">
        <div className="mb-3 flex items-center gap-3 rounded-lg bg-[#075e54] px-3 py-2 text-white">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-sm font-semibold">K</div>
          <div>
            <p className="text-sm leading-tight font-semibold">Kandy Bakes</p>
            <p className="text-xs text-white/70">{typing ? 'typing…' : 'AI assistant, online'}</p>
          </div>
        </div>
        <div className="flex min-h-[15.5rem] flex-col justify-end gap-2">
          {chat.slice(0, shown).map((m, i) => (
            <p key={`${run}-${i}`} className={`chat-in max-w-[85%] rounded-lg px-3 py-2 text-sm leading-snug text-[#111b21] shadow-sm ${m.mine ? 'self-end bg-[#d9fdd3]' : 'self-start bg-white'}`}>
              {m.text}
            </p>
          ))}
          {typing && (
            <p className="chat-in flex gap-1 self-end rounded-lg bg-[#d9fdd3] px-3 py-3" aria-label="Assistant is typing">
              <span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" />
            </p>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setRun((r) => r + 1)}
        disabled={shown < chat.length}
        className="mx-auto mt-4 block rounded-full px-4 py-2 text-sm text-white/70 transition hover:text-white disabled:opacity-0"
      >
        Play it again
      </button>
    </div>
  );
}
