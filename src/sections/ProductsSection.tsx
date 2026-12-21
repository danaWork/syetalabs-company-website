import Link from 'next/link';

function ChatBubble({ from, children }: { from: 'customer' | 'bot'; children: React.ReactNode }) {
  const mine = from === 'bot';
  return (
    <div className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
      <p
        className={`max-w-[85%] rounded-xl px-3.5 py-2 text-[15px] leading-snug shadow-sm ${
          mine ? 'rounded-tr-sm bg-[#d9fdd3] text-[#111b21]' : 'rounded-tl-sm bg-white text-[#111b21]'
        }`}
      >
        {children}
      </p>
    </div>
  );
}

export default function ProductsSection() {
  return (
    <section id="products" className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <p className="text-sm font-medium text-leaf">Syeta Products</p>
        <h2 className="mt-3 max-w-3xl font-serif text-3xl leading-tight font-medium sm:text-[2.6rem]">
          We build the tools we kept wishing our clients had.
        </h2>

        {/* WhatsApp assistant */}
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-serif text-2xl font-medium">WhatsApp assistant</h3>
              <span className="rounded-full border border-leaf/50 px-3 py-0.5 text-xs font-medium text-leaf">
                Pilots open
              </span>
            </div>
            <p className="mt-4 text-lg leading-relaxed text-paper/75">
              Most small businesses here already run on WhatsApp. The trouble
              is that someone has to answer it, at 11 at night, on a poya day,
              in the middle of a busy lunch.
            </p>
            <p className="mt-4 leading-relaxed text-paper/75">
              Our assistant learns your menu, prices, opening hours and
              policies, then answers your customers for you. It takes orders
              and bookings, and hands the chat to a real person when it should.
              It speaks Sinhala, Tamil and English, and it only talks about
              your business.
            </p>
            <ul className="mt-6 space-y-2 text-paper/80">
              <li className="flex gap-3"><span className="text-leaf">&#10003;</span> Set up for you, no technical work on your side</li>
              <li className="flex gap-3"><span className="text-leaf">&#10003;</span> A simple monthly price, plus a one-time setup</li>
              <li className="flex gap-3"><span className="text-leaf">&#10003;</span> You see every conversation, and can step in any time</li>
            </ul>
            <Link
              href="/contact?topic=whatsapp"
              className="mt-8 inline-block rounded-full bg-leaf px-6 py-3 font-medium text-ink transition hover:bg-paper"
            >
              Join the pilot
            </Link>
          </div>

          <div className="mx-auto w-full max-w-sm rounded-[1.4rem] bg-[#efeae2] p-4 shadow-2xl" aria-label="Example WhatsApp conversation">
            <div className="mb-3 flex items-center gap-3 rounded-lg bg-[#075e54] px-3 py-2 text-white">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-sm font-semibold">K</div>
              <div>
                <p className="text-sm font-semibold leading-tight">Kandy Bakes</p>
                <p className="text-xs text-white/70">usually replies instantly</p>
              </div>
            </div>
            <div className="space-y-2">
              <ChatBubble from="customer">Hi, do you have chocolate cake for tomorrow? 1kg</ChatBubble>
              <ChatBubble from="bot">Hi! Yes, a 1kg chocolate cake is Rs. 4,200. Would you like any writing on it?</ChatBubble>
              <ChatBubble from="customer">&ldquo;Happy birthday Amma&rdquo; please. Pick up at 5</ChatBubble>
              <ChatBubble from="bot">Done. Order for tomorrow at 5 pm, &ldquo;Happy birthday Amma&rdquo;. We&apos;ll send a reminder in the morning.</ChatBubble>
            </div>
            <p className="mt-3 text-center text-[11px] text-[#667781]">An example conversation</p>
          </div>
        </div>

        {/* LendRoots */}
        <div className="mt-20 grid gap-8 border-t border-paper/15 pt-12 md:grid-cols-[1fr_1.6fr] md:gap-16">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-serif text-2xl font-medium">LendRoots</h3>
              <span className="rounded-full border border-paper/30 px-3 py-0.5 text-xs font-medium text-paper/70">
                In conversations with lenders
              </span>
            </div>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-paper/75">
              Lending software for finance and microfinance companies: loan
              applications, approvals, repayments and reminders in one place,
              built for how lending actually works in Sri Lanka.
            </p>
            <p className="mt-4 leading-relaxed text-paper/75">
              We&apos;ve built a mobile wallet for a Sri Lankan finance
              company before, and LendRoots grows out of that work. We&apos;re talking to
              lenders now about what they need first. If you run a lending
              business, we&apos;d like to hear from you.
            </p>
            <Link
              href="/contact?topic=lendroots"
              className="mt-6 inline-block font-medium text-paper underline decoration-leaf decoration-2 underline-offset-4 hover:text-leaf"
            >
              Talk to us about LendRoots
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
