'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const links = [
  { href: '/#teams', label: 'Teams' },
  { href: '/#products', label: 'Products' },
  { href: '/#how-we-work', label: 'How we work' },
  { href: '/#story', label: 'Our story' },
  { href: 'https://blog.syetalabs.org/', label: 'Blog' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        <Link href="/" aria-label="Syeta Labs home" className="shrink-0">
          <Image
            src="/assets/LogoHeadder.png"
            alt="Syeta Labs"
            width={104}
            height={34}
            priority
          />
        </Link>

        <ul className="hidden items-center gap-7 text-[15px] text-ink-soft md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="transition hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/contact"
          className="hidden rounded-full bg-ink px-5 py-2 text-[15px] font-medium text-paper transition hover:bg-moss md:inline-block"
        >
          Talk to us
        </Link>

        <button
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 p-2 text-ink md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h10" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-line/70 bg-paper md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3 text-lg">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-ink-soft hover:text-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 pb-1">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="inline-block rounded-full bg-ink px-5 py-2 text-base font-medium text-paper"
              >
                Talk to us
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
