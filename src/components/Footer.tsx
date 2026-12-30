import Image from 'next/image';
import Link from 'next/link';
import { COMPANY } from './LegalPage';
import { RELIGIOUS_AI_URL } from '@/data/company';

const socials = [
  { href: 'https://web.facebook.com/syetalabsofficial', icon: 'facebook_footer.svg', label: 'Facebook' },
  { href: 'https://www.linkedin.com/company/syetalabs', icon: 'linkedin_footer.svg', label: 'LinkedIn' },
  { href: 'https://www.instagram.com/syetalabs', icon: 'instagram_footer.svg', label: 'Instagram' },
  { href: 'https://github.com/syetalabs', icon: 'github_footer.svg', label: 'GitHub' },
  { href: 'https://www.upwork.com/agencies/1372270430554996736/', icon: 'upwork_footer.svg', label: 'Upwork' },
];

const columns = [
  {
    title: 'Syeta Tech',
    links: [
      { href: '/tech#services', label: 'Dedicated teams' },
      { href: '/tech#services', label: 'Staff augmentation' },
      { href: '/tech#services', label: 'Product engineering' },
      { href: '/whatsapp', label: 'Syeta Sell for WhatsApp' },
      { href: RELIGIOUS_AI_URL, label: 'Multi-Religious AI Chatbot \u2197' },
    ],
  },
  {
    title: 'Syeta Finance',
    links: [
      { href: '/finance#services', label: 'Finance teams' },
      { href: 'https://www.lendroots.com', label: 'LendRoots \u2197' },
      { href: 'https://fund.syetalabs.org', label: 'Syeta Funding \u2197' },
      { href: '/finance#services', label: 'Fintech engineering' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/#about', label: 'About' },
      { href: '/case-studies', label: 'Case studies' },
      { href: '/talent', label: 'Careers' },
      { href: 'https://blog.syetalabs.org/', label: 'Insights' },
      { href: '/#remote-teams', label: 'Remote teams' },
      { href: '/contact', label: 'Contact' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-night text-white/60">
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
              Dedicated engineering and finance teams, and the software products that power them.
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
              <h4 className="text-sm font-medium text-white">{c.title}</h4>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="break-all transition hover:text-leaf sm:break-normal">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 text-sm text-white/45">
          <p>
            {COMPANY.legalName}, Reg. no. {COMPANY.regNo}. Registered office: {COMPANY.address}
          </p>
          <p className="mt-1">Correspondence: {COMPANY.correspondence}</p>
          <p className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
            <span>&copy; {new Date().getFullYear()} Syeta Labs</span>
            <Link href="/privacy" className="hover:text-leaf">Privacy policy</Link>
            <Link href="/terms" className="hover:text-leaf">Terms of service</Link>
            <a href={`mailto:${COMPANY.email}`} className="hover:text-leaf">{COMPANY.email}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
