import { MapPin, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WorkExperienceCard({ experience }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
      className="dossier-card p-5 md:p-6 h-full flex flex-col"
    >
      <div className="flex flex-col gap-3 mb-4">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-brass-600 mb-2">
            {experience.period}
          </p>
          <h3 className="text-base font-semibold text-ink-200">{experience.role}</h3>
          <p className="text-ink-500 text-sm mt-0.5">
            <span className="text-brass-600 font-medium">{experience.company}</span>
            {experience.subCompany && (
              <> <span className="text-ink-700">/</span> <span className="text-ink-600">{experience.subCompany}</span></>
            )}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-mono text-ink-600">
          <span className="inline-flex items-center gap-1"><Calendar size={10} />{experience.period}</span>
          <span className="inline-flex items-center gap-1"><MapPin size={10} />{experience.location}</span>
        </div>
      </div>

      <ul className="space-y-1.5 mb-5">
        {experience.highlights.map((h, i) => (
          <li key={i} className="text-ink-400 text-sm leading-relaxed flex items-start gap-2">
            <span className="text-brass-600 mt-1.5 shrink-0 select-none">—</span>
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-ink-900">
        {experience.stack.map((tech) => (
          <span key={tech} className="tag">{tech}</span>
        ))}
      </div>
    </motion.article>
  );
}
