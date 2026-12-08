export default function SectionHeading({ label, title, subtitle }) {
  return (
    <div className="mb-12 flex flex-col gap-5 border-t border-ink-900 pt-6 md:flex-row md:items-start md:justify-between md:gap-12">
      <div className="max-w-2xl">
        {label && (
          <span className="mb-3 block font-mono text-2xs uppercase tracking-[0.22em] text-ink-600">
            {label}
          </span>
        )}
        <h2 className="font-display text-3xl leading-[1.05] tracking-tight text-ink-100 text-balance md:text-4xl">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="max-w-sm text-sm leading-relaxed text-ink-500 md:pt-7 md:text-right">
          {subtitle}
        </p>
      )}
    </div>
  );
}
