import { MapPin, Calendar } from 'lucide-react';

export default function WorkExperienceCard({ experience, isLast }) {
  return (
    <div className="relative pb-10">
      {/* Dot on the timeline */}
      <div className="absolute left-[-23px] top-2 w-[13px] h-[13px] rounded-full border-2 border-brass-600 bg-paper z-10" />

      <div className="dossier-card p-5 md:p-6">
        <div className="flex flex-col gap-3 mb-4">
          <div>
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

        <ul className="space-y-1.5 mb-4">
          {experience.highlights.map((h, i) => (
            <li key={i} className="text-ink-400 text-sm leading-relaxed flex items-start gap-2">
              <span className="text-brass-600 mt-1.5 shrink-0 select-none">—</span>
              {h}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5">
          {experience.stack.map((tech) => (
            <span key={tech} className="tag">{tech}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
