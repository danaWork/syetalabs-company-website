'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { RELIGIOUS_AI_URL } from '@/data/company';

type Division = 'group' | 'tech' | 'finance';

const divisions: { id: Division; href: string; label: string; dot: string }[] = [
  { id: 'group', href: '/', label: 'Syeta Labs Group', dot: 'bg-white' },
  { id: 'tech', href: '/tech', label: 'Syeta Tech', dot: 'bg-leaf' },
  { id: 'finance', href: '/finance', label: 'Syeta Finance', dot: 'bg-sky' },
];

const navByDivision: Record<Division, { href: string; label: string }[]> = {
  group: [
    { href: '/#remote-teams', label: 'Remote teams' },
    { href: '/tech', label: 'Tech' },
    { href: '/finance', label: 'Finance' },
    { href: '/#products', label: 'Products' },
    { href: '/#about', label: 'About' },
    { href: '/case-studies', label: 'Case studies' },
    { href: 'https://blog.syetalabs.org/', label: 'Insights' },
  ],
  tech: [
    { href: '/tech#services', label: 'Services' },
    { href: '/tech#expertise', label: 'Expertise' },
    { href: '/tech#products', label: 'AI products' },
    { href: '/tech#models', label: 'Engagement models' },
    { href: '/case-studies', label: 'Case studies' },
    { href: 'https://blog.syetalabs.org/', label: 'Insights' },
  ],
  finance: [
    { href: '/finance#services', label: 'Services' },
    { href: '/finance#lendroots', label: 'LendRoots' },
    { href: '/finance#crowdfunding', label: 'Crowdfunding' },
    { href: '/finance#process', label: 'How we work' },
    { href: '/case-studies', label: 'Case studies' },
    { href: 'https://blog.syetalabs.org/', label: 'Insights' },
  ],
};

function currentDivision(path: string): Division {
  if (path.startsWith('/tech')) return 'tech';
  if (path.startsWith('/finance')) return 'finance';
  return 'group';
}

export default function Header() {
  const pathname = usePathname() ?? '/';
  const division = currentDivision(pathname);
  const nav = navByDivision[division];
  const [open, setOpen] = useState(false);
  const accent = division === 'finance' ? 'bg-sky text-night hover:bg-white' : 'bg-leaf text-night hover:bg-white';

  return (
    <header className="sticky top-0 z-40 bg-night/95 text-white backdrop-blur">
      {/* Division tabs */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <nav aria-label="Divisions" className="-mb-px flex overflow-x-auto">
            {divisions.map((d) => {
              const active = d.id === division;
              return (
                <Link
                  key={d.id}
                  href={d.href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex shrink-0 items-center gap-2 border-b-2 px-3 py-2.5 text-[13px] font-medium transition first:pl-0 ${
                    active ? 'border-white text-white' : 'border-transparent text-white/55 hover:text-white'
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${d.dot}`} />
                  {d.label}
                </Link>
              );
            })}
          </nav>
          <div className="hidden items-center gap-5 text-[13px] text-white/55 md:flex">
            <a href={RELIGIOUS_AI_URL} target="_blank" rel="noopener noreferrer" className="text-leaf hover:text-white">Try our Multi-Religious AI &#8599;</a>
            <Link href="/talent" className="hover:text-white">Careers</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
          </div>
        </div>
      </div>

      {/* Main row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href={division === 'group' ? '/' : `/${division}`} aria-label="Syeta Labs home" className="flex shrink-0 items-center gap-3">
          <Image src="/assets/SyetaLogo-Alternative.png" alt="Syeta Labs" width={112} height={37} priority />
          {division !== 'group' && (
            <span className={`hidden border-l border-white/20 pl-3 text-sm font-semibold tracking-wide sm:inline ${division === 'tech' ? 'text-leaf' : 'text-sky'}`}>
              {division === 'tech' ? 'Tech' : 'Finance'}
            </span>
          )}
        </Link>

        <ul className="hidden items-center gap-7 text-[15px] text-white/75 lg:flex">
          {nav.map((l) => (
            <li key={l.label}>
              <Link href={l.href} className="transition hover:text-white">{l.label}</Link>
            </li>
          ))}
        </ul>

        <Link
          href={division === 'finance' ? '/contact?topic=finance' : '/contact?topic=team'}
          className={`hidden rounded-full px-5 py-2.5 text-[15px] font-semibold transition lg:inline-block ${accent}`}
        >
          Build your team
        </Link>

        <button
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 p-2 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-5 py-4 text-lg sm:px-8">
            {nav.map((l) => (
              <li key={l.label}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block py-2 text-white/80 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
 <li>
              <a href={RELIGIOUS_AI_URL} target="_blank" rel="noopener noreferrer" className="block py-2 text-leaf">Try our Multi-Religious AI &#8599;</a>
            </li>
            <li>
              <Link href="/talent" onClick={() => setOpen(false)} className="block py-2 text-white/80 hover:text-white">Careers</Link>
            </li>
            <li className="pt-3">
              <Link href="/contact" onClick={() => setOpen(false)} className={`inline-block rounded-full px-5 py-2.5 text-base font-semibold ${accent}`}>
                Build your team
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
