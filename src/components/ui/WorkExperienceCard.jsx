import { motion } from 'framer-motion';
import { MapPin, Calendar } from 'lucide-react';

export default function WorkExperienceCard({ experience, index, isLast }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="relative pl-8 md:pl-12 pb-12"
    >
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-[11px] md:left-[15px] top-10 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500/50 to-transparent" />
      )}

      {/* Timeline dot */}
      <div className="absolute left-0 md:left-[3px] top-2 w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 ring-4 ring-surface flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-white" />
      </div>

      <div className="glass-card p-6 md:p-8 hover-tilt">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <div>
            <h3 className="text-xl font-bold text-white">
              {experience.role}
            </h3>
            <div className="flex items-center gap-1 text-indigo-400 font-semibold mt-1">
              {experience.company}
              {experience.subCompany && (
                <>
                  <span className="text-white/30 mx-1">·</span>
                  <span className="text-white/50">{experience.subCompany}</span>
                </>
              )}
            </div>
          </div>
          <div className="flex flex-col sm:items-end gap-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-white/40 bg-white/5 px-3 py-1 rounded-full">
              <Calendar size={12} />
              {experience.period}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-white/30">
              <MapPin size={12} />
              {experience.location}
            </span>
          </div>
        </div>

        {/* Highlights */}
        <ul className="space-y-2 mb-5">
          {experience.highlights.map((h, i) => (
            <li key={i} className="text-white/60 text-sm leading-relaxed flex items-start gap-2">
              <span className="text-indigo-400 mt-1.5 shrink-0">▹</span>
              {h}
            </li>
          ))}
        </ul>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5">
          {experience.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
