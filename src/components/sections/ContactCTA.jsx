import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CalendarDays, X } from 'lucide-react';
import social from '../../data/social';

export default function ContactCTA() {
  const [showCalendar, setShowCalendar] = useState(false);
  const closeRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!showCalendar) return;

    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') setShowCalendar(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      triggerRef.current?.focus();
    };
  }, [showCalendar]);

  return (
    <section id="contact" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 border-t border-ink-900 pt-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <p className="mb-4 flex items-center gap-3 font-mono text-2xs uppercase tracking-[0.22em] text-ink-600">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-brass-500" />
              Open to opportunities
            </p>

            <h2 className="font-display text-4xl leading-[1.02] tracking-tight text-ink-100 md:text-6xl">
              Let's build something
              <br />
              <span className="italic text-ink-200">worth shipping.</span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-relaxed text-ink-500">
              Whether you need a backend architect, an AI researcher, or a technical partner
              for your next venture — I reply personally.
            </p>

            <div
              id="contact-actions"
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a href={social.email.business} className="btn-primary">
                Send email
                <ArrowRight size={14} />
              </a>
              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>

          <div className="lg:pt-10">
            <div className="border border-ink-900 bg-paper-50 p-6">
              <h3 className="font-display text-xl text-ink-200">Prefer to talk?</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                Book a 30-minute call. I'll come prepared with questions about your system,
                not a sales pitch.
              </p>
              <button
                ref={triggerRef}
                onClick={() => setShowCalendar(true)}
                aria-haspopup="dialog"
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 border border-ink-800 px-5 text-sm font-medium text-ink-300 transition-colors duration-fast hover:border-ink-600 hover:text-ink-100 focus-visible:outline focus-visible:outline-1 focus-visible:outline-brass-600"
              >
                <CalendarDays size={14} />
                Book a meeting
              </button>
            </div>
          </div>
        </div>
      </div>

      {showCalendar && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-paper/85 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowCalendar(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="calendar-title"
            className="relative w-full max-w-2xl border border-ink-900 bg-paper-100 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-ink-900 px-5 py-3">
              <h3 id="calendar-title" className="text-sm font-semibold text-ink-300">
                Schedule a meeting
              </h3>
              <button
                ref={closeRef}
                onClick={() => setShowCalendar(false)}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center p-1.5 text-ink-500 transition-colors duration-fast hover:bg-paper-200 hover:text-ink-200 focus-visible:outline focus-visible:outline-1 focus-visible:outline-brass-600"
                aria-label="Close scheduling dialog"
              >
                <X size={16} />
              </button>
            </div>
            <iframe
              src={social.calendar}
              className="h-[450px] w-full border-0 sm:h-[550px]"
              style={{ filter: 'invert(0.92) hue-rotate(180deg)' }}
              title="Book a meeting with Soledayo Fadakinte"
            />
          </div>
        </div>
      )}
    </section>
  );
}
