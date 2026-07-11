import { ArrowRight, CalendarDays, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import social from '../../data/social';

export default function ContactCTA() {
  const [showCalendar, setShowCalendar] = useState(false);

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-xl mx-auto text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="h-px w-8 bg-ink-900 hidden sm:block" />
          <Sparkles size={14} className="text-brass-600" />
          <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-ink-600">Open to Opportunities</span>
          <div className="h-px w-8 bg-ink-900 hidden sm:block" />
        </div>

        <h2 className="text-3xl md:text-4xl font-semibold text-ink-200 mb-4 text-balance">
          Let's Build <span className="text-brass-500">Something Worth Shipping</span>
        </h2>

        <p className="text-ink-500 text-base mb-10 leading-relaxed">
          Whether you need a backend architect, an AI researcher, or a technical partner for your next venture — I'm ready to deliver.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
          <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Connect on LinkedIn
            <ArrowRight size={14} />
          </a>
          <a href={social.email.business} className="btn-outline">Send Email</a>
        </div>

        <p className="text-ink-600 text-xs mb-3">or</p>

        <button
          onClick={() => setShowCalendar(true)}
          className="inline-flex items-center gap-2 px-5 py-3 border border-ink-800 text-ink-400 text-sm font-medium hover:border-ink-600 hover:text-ink-200 transition-colors duration-150 min-h-[44px]"
        >
          <CalendarDays size={14} />
          <span>Book a Meeting</span>
        </button>
      </div>

      {showCalendar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-paper/80 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-paper-100 border border-ink-900 shadow-2xl">
            <div className="flex items-center justify-between px-5 py-3 border-b border-ink-900">
              <h3 className="text-ink-300 font-semibold text-sm">Schedule a Meeting</h3>
              <button
                onClick={() => setShowCalendar(false)}
                className="p-1.5 text-ink-500 hover:text-ink-200 hover:bg-ink-900/30 transition-colors focus:outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-brass-600"
              >
                <X size={16} />
              </button>
            </div>
            <iframe
              src={social.calendar}
              className="w-full h-[450px] sm:h-[550px] border-0"
              style={{ filter: 'invert(0.92) hue-rotate(180deg)' }}
              title="Book a meeting with Soledayo"
            />
          </div>
        </div>
      )}
    </section>
  );
}
