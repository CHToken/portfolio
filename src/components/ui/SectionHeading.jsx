export default function SectionHeading({ label, title, subtitle }) {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-px flex-1 bg-ink-900" />
        {label && (
          <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-ink-600">
            {label}
          </span>
        )}
      </div>
      <h2 className="text-2xl md:text-3xl font-semibold text-ink-200 mb-2 text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="text-ink-500 text-sm leading-relaxed max-w-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
