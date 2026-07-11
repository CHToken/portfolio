import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, CalendarDays, X } from 'lucide-react';
import { useState } from 'react';
import social from '../../data/social';

export default function ContactCTA() {
  const [showCalendar, setShowCalendar] = useState(false);

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-surface via-indigo-950/20 to-surface pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl mx-auto text-center relative"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-6">
          <Sparkles size={16} />
          <span>Open to Opportunities</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 text-balance">
          Let&apos;s Build{' '}
          <span className="gradient-text">Something Great</span> Together
        </h2>
        <p className="text-white/50 text-lg mb-10 max-w-xl mx-auto text-balance">
          Whether you need a full-stack blockchain engineer, a trading bot specialist, or a technical
          partner for your next Web3 venture — I&apos;m ready to help.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Connect on LinkedIn
            <ArrowRight size={18} />
          </a>
          <a
            href={social.email.business}
            className="btn-outline"
          >
            Send Email
          </a>
        </div>

        <div className="mt-6">
          <button
            onClick={() => setShowCalendar(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-semibold hover:bg-emerald-500/30 hover:text-emerald-200 transition-all duration-300"
          >
            <CalendarDays size={16} />
            <span>Book a Meeting</span>
          </button>
        </div>
      </motion.div>

      {/* Calendar Modal */}
      {showCalendar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative w-full max-w-2xl bg-surface-100 rounded-2xl border border-white/10 overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <h3 className="text-white font-semibold">Schedule a Meeting</h3>
              <button
                onClick={() => setShowCalendar(false)}
                className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <iframe
              src={social.calendar}
              className="w-full h-[600px] border-0"
              style={{ filter: 'invert(0.9) hue-rotate(180deg)' }}
              title="Book a meeting with Soledayo"
            />
          </motion.div>
        </div>
      )}
    </section>
  );
}
