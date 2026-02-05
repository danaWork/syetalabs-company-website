'use client';
import Reveal from '@/components/Reveal';

export default function EventsSection() {
  return (
    <section id="events" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center space-y-2">
          <p className="text-sm uppercase tracking-[0.12em] text-[#244853] font-semibold">Events</p>
            <h2
              className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent leading-tight"
              style={{
                backgroundImage:
                  'linear-gradient(90deg, #0f1f26 0%, #0f1f26 30%, #0a6a32 55%, #05CC42 100%)',
              }}
            >
              Join our upcoming sessions
            </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Reserve your spot for live workshops, demos, and community meetups.
          </p>
        </div>

        <Reveal width="100%">
          <div className="bg-gray-50 border border-[#bfcbda88] rounded-2xl shadow-sm p-4 md:p-6">
            <div className="w-full overflow-hidden rounded-xl border border-[#bfcbda88]">
              <iframe
                src="https://luma.com/embed/calendar/cal-amLdlFamt27Bbo3/events?lt=light"
                width="100%"
                height="540"
                frameBorder="0"
                style={{ border: '0', minHeight: '540px' }}
                allowFullScreen
                aria-hidden="false"
                tabIndex={0}
                loading="lazy"
                title="Syeta Labs Events"
              ></iframe>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
