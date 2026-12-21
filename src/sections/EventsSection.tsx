import { SectionHeading } from './blocks';

export default function EventsSection() {
  return (
    <section id="events" className="bg-paper-deep py-24">
      <div className="mx-auto grid px-5 sm:px-8 max-w-7xl gap-12 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading
          eyebrow="Events"
          title="Talks, workshops and demos."
          lead="We host sessions for engineers, founders and finance leaders on AI, product engineering and fintech. See what's coming up."
        />
        <div className="overflow-hidden rounded-2xl border border-line bg-white">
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
