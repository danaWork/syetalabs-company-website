import Image from 'next/image';
import Link from 'next/link';
import { COMPANY } from './LegalPage';

const socials = [
  { href: 'https://web.facebook.com/syetalabsofficial', icon: 'facebook_footer.svg', label: 'Facebook' },
  { href: 'https://www.linkedin.com/company/syetalabs', icon: 'linkedin_footer.svg', label: 'LinkedIn' },
  { href: 'https://www.instagram.com/syetalabs', icon: 'instagram_footer.svg', label: 'Instagram' },
  { href: 'https://github.com/syetalabs', icon: 'github_footer.svg', label: 'GitHub' },
  { href: 'https://www.upwork.com/agencies/1372270430554996736/', icon: 'upwork_footer.svg', label: 'Upwork' },
];

const columns = [
  {
    title: 'What we do',
    links: [
      { href: '/#teams', label: 'Syeta Teams' },
      { href: '/#products', label: 'WhatsApp assistant' },
      { href: '/#products', label: 'LendRoots' },
      { href: '/#how-we-work', label: 'How we work' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/#story', label: 'Our story' },
      { href: 'https://blog.syetalabs.org/', label: 'Blog' },
      { href: '/#events', label: 'Events' },
      { href: '/contact?topic=network', label: 'Join the network' },
    ],
  },
  {
    title: 'Get in touch',
    links: [
      { href: '/contact', label: 'Contact form' },
      { href: `mailto:${COMPANY.email}`, label: COMPANY.email },
      { href: '/privacy', label: 'Privacy policy' },
      { href: '/terms', label: 'Terms of service' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-paper/70">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Image
              src="/assets/SyetaLogo-Alternative.png"
              alt="Syeta Labs"
              width={110}
              height={36}
            />
            <p className="mt-5 max-w-xs leading-relaxed">
              Senior Sri Lankan teams and simple AI products. Made in Kandy.
            </p>
            <div className="mt-6 flex gap-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="opacity-70 transition hover:opacity-100"
                >
                  <Image src={`/assets/${s.icon}`} alt="" width={20} height={20} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-medium text-paper">{c.title}</h4>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="break-all transition hover:text-leaf sm:break-normal">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-paper/15 pt-6 text-sm text-paper/50">
          <p>
            {COMPANY.legalName} · Reg. no. {COMPANY.regNo} · {COMPANY.address}
          </p>
          <p className="mt-1">&copy; {new Date().getFullYear()} Syeta Labs</p>
        </div>
      </div>
    </footer>
  );
}
