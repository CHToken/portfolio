import { MapPin } from 'lucide-react';

export default function WorkExperienceCard({ experience }) {
  return (
    <article className="flex h-full flex-col border border-ink-900 bg-paper-50 p-5 md:p-6">
      <div className="mb-4 flex flex-col gap-2">
        <p className="font-mono text-2xs uppercase tracking-[0.18em] text-brass-600">
          {experience.period}
        </p>
        <h3 className="text-base font-semibold leading-snug text-ink-200">{experience.role}</h3>
        <p className="text-sm text-ink-500">
          <span className="font-medium text-brass-600">{experience.company}</span>
          {experience.subCompany && (
            <>
              {' '}
              <span className="text-ink-600">/</span>{' '}
              <span className="text-ink-600">{experience.subCompany}</span>
            </>
          )}
        </p>
        <p className="inline-flex items-center gap-1.5 font-mono text-2xs text-ink-600">
          <MapPin size={10} aria-hidden="true" />
          {experience.location}
        </p>
      </div>

      <ul className="mb-5 space-y-1.5">
        {experience.highlights.map((h, i) => (
          <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-ink-400">
            <span className="mt-0.5 shrink-0 select-none font-mono text-2xs text-brass-600">
              —
            </span>
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-1.5 border-t border-ink-900 pt-4">
        {experience.stack.map((tech) => (
          <span key={tech} className="tag">
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}
