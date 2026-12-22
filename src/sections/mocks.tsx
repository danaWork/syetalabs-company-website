/* Product-style panels used as hero and feature visuals. All data shown is illustrative. */

function Bubble({ mine, children }: { mine?: boolean; children: React.ReactNode }) {
  return (
    <div className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
      <p className={`max-w-[85%] rounded-xl px-3.5 py-2 text-[14px] leading-snug text-[#111b21] shadow-sm ${mine ? 'rounded-tr-sm bg-[#d9fdd3]' : 'rounded-tl-sm bg-white'}`}>
        {children}
      </p>
    </div>
  );
}

export function WhatsAppMock() {
  return (
    <div className="mx-auto w-full max-w-sm rounded-[1.6rem] border border-white/10 bg-[#efeae2] p-4 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]" aria-label="Example WhatsApp conversation">
      <div className="mb-3 flex items-center gap-3 rounded-lg bg-[#075e54] px-3 py-2 text-white">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-sm font-semibold">K</div>
        <div>
          <p className="text-sm leading-tight font-semibold">Kandy Bakes</p>
          <p className="text-xs text-white/70">AI assistant · online</p>
        </div>
      </div>
      <div className="space-y-2">
        <Bubble>Hi, do you have chocolate cake for tomorrow? 1kg</Bubble>
        <Bubble mine>Yes! A 1kg chocolate cake is Rs. 4,200. Would you like a message on it?</Bubble>
        <Bubble>&ldquo;Happy birthday Amma&rdquo; please. Pick up at 5</Bubble>
        <Bubble mine>Confirmed for tomorrow, 5 pm. We&apos;ll send a reminder in the morning.</Bubble>
      </div>
    </div>
  );
}

const financeTeam = [
  { initials: 'FM', role: 'Finance Manager', meta: 'ACCA · 10 yrs', status: 'Active' },
  { initials: 'SA', role: 'Senior Accountant', meta: 'CA · 7 yrs', status: 'Active' },
  { initials: 'AC', role: 'Accounts Executive', meta: 'Xero, QuickBooks', status: 'Active' },
  { initials: 'PY', role: 'Payroll Specialist', meta: '5 yrs', status: 'Onboarding' },
  { initials: 'FE', role: 'Fintech Engineer', meta: 'Payments · 8 yrs', status: 'Onboarding' },
];

const team = [
  { initials: 'TL', role: 'Tech Lead', meta: '11 yrs · Java, AWS', status: 'Active' },
  { initials: 'SE', role: 'Senior Engineer', meta: '8 yrs · React, Node', status: 'Active' },
  { initials: 'SE', role: 'Senior Engineer', meta: '7 yrs · Flutter', status: 'Active' },
  { initials: 'QA', role: 'QA Engineer', meta: '6 yrs · Automation', status: 'Onboarding' },
  { initials: 'UX', role: 'Product Designer', meta: '6 yrs · Figma', status: 'Onboarding' },
];

export function TeamPanel({ variant = 'tech' }: { variant?: 'tech' | 'finance' }) {
  const finance = variant === 'finance';
  const members = finance ? financeTeam : team;
  const tone = finance ? 'text-sky' : 'text-leaf';
  return (
    <div className="rounded-2xl border border-white/10 bg-night-2/90 p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] backdrop-blur">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs tracking-wider text-white/50 uppercase">Your dedicated team</p>
          <p className="mt-1 text-lg font-semibold text-white">{finance ? 'Finance team' : 'Product squad'} · 5 people</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${finance ? 'bg-sky/15 text-sky' : 'bg-leaf/15 text-leaf'}`}>Live in 2 weeks</span>
      </div>
      <ul className="mt-6 divide-y divide-white/10">
        {members.map((m, i) => (
          <li key={i} className="flex items-center gap-4 py-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white">{m.initials}</span>
            <div className="flex-1">
              <p className="text-sm font-medium text-white">{m.role}</p>
              <p className="text-xs text-white/50">{m.meta}</p>
            </div>
            <span className={`text-xs font-medium ${m.status === 'Active' ? tone : 'text-white/50'}`}>{m.status}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[11px] text-white/35">Illustrative team composition</p>
    </div>
  );
}

const bars = [42, 55, 48, 62, 70, 66, 78, 84, 80, 92];

export function LoanPanel() {
  return (
    <div className="rounded-2xl border border-white/10 bg-night-2/90 p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] backdrop-blur">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs tracking-wider text-white/50 uppercase">LendRoots · Portfolio</p>
          <p className="mt-1 text-lg font-semibold text-white">Branch overview</p>
        </div>
        <span className="rounded-full bg-sky/15 px-3 py-1 text-xs font-semibold text-sky">This month</span>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3">
        {[
          ['Active loans', '1,284'],
          ['Collected', '96.2%'],
          ['Overdue', '38'],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-white/[0.05] p-3">
            <p className="text-[11px] text-white/50">{k}</p>
            <p className="mt-1 text-lg font-semibold text-white">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 flex h-28 items-end gap-2">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-sky-deep to-sky" style={{ height: `${h}%`, opacity: 0.45 + i * 0.055 }} />
        ))}
      </div>
      <ul className="mt-6 space-y-2 text-sm">
        <li className="flex justify-between text-white/70"><span>WhatsApp reminders sent</span><span className="text-white">412</span></li>
        <li className="flex justify-between text-white/70"><span>Applications awaiting approval</span><span className="text-white">17</span></li>
      </ul>
      <p className="mt-4 text-[11px] text-white/35">Illustrative data</p>
    </div>
  );
}

const pillars = [
  { name: 'Remote teams', href: '/#remote-teams', dot: 'bg-white', items: ['Engineering', 'Marketing', 'Sales', 'Support', 'Data entry', 'Recovery'] },
  { name: 'Syeta Tech', href: '/tech', dot: 'bg-leaf', items: ['Dedicated teams', 'Product engineering', 'AI development'] },
  { name: 'Syeta Finance', href: '/finance', dot: 'bg-sky', items: ['Finance teams', 'Fintech engineering', 'Lending software'] },
  { name: 'Products', href: '/#products', dot: 'bg-leaf', items: ['Multi-Religious AI', 'WhatsApp AI', 'LendRoots', 'Crowdfunding'] },
];

/* The whole company at a glance, for the group hero. */
export function GroupOverviewPanel() {
  return (
    <div className="rounded-2xl border border-white/10 bg-night-2/90 p-5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] backdrop-blur sm:p-6">
      <p className="text-xs tracking-wider text-white/50 uppercase">Syeta Labs at a glance</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {pillars.map((p) => (
          <a key={p.name} href={p.href} className="group rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-white/30 hover:bg-white/[0.06]">
            <p className="flex items-center gap-2 font-semibold text-white">
              <span className={`h-2 w-2 rounded-full ${p.dot}`} />
              {p.name}
              <span className="ml-auto text-white/40 transition group-hover:translate-x-0.5 group-hover:text-white">&rarr;</span>
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {p.items.map((i) => (
                <li key={i} className="rounded-full bg-white/[0.07] px-2.5 py-0.5 text-[12px] text-white/70">{i}</li>
              ))}
            </ul>
          </a>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between rounded-xl bg-leaf/10 px-4 py-3 text-sm">
        <span className="text-white/80">One partner, one point of contact</span>
        <span className="font-semibold text-leaf">Since 2020</span>
      </div>
    </div>
  );
}
