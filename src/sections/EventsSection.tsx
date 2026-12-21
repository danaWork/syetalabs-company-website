export default function EventsSection() {
  return (
    <section id="events" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <h2 className="font-serif text-3xl leading-tight font-medium text-ink">
            Meetups and sessions
          </h2>
          <p className="mt-4 leading-relaxed text-ink-soft">
            Now and then we run talks, workshops and demos for developers and
            business owners. If something is coming up, it&apos;s here.
          </p>
        </div>
        <div className="overflow-hidden rounded-lg border border-line bg-white">
          <iframe
            src="https://luma.com/embed/calendar/cal-amLdlFamt27Bbo3/events?lt=light"
            width="100%"
            height="460"
            style={{ border: 0, minHeight: 460 }}
            allowFullScreen
            loading="lazy"
            title="Syeta Labs events"
          />
        </div>
      </div>
    </section>
  );
}
