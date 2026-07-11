export default function RecommendationCard({ recommendation }) {
  return (
    <div className="dossier-card-hover p-6 relative">
      <div className="hidden lg:block absolute top-6 left-0 w-2 h-2 border border-brass-600 bg-paper -translate-x-1/2 z-10" />
      <div className="flex items-start gap-3 mb-3">
        <div className="w-9 h-9 border border-brass-600/30 flex items-center justify-center text-brass-500 font-mono text-xs shrink-0">
          {recommendation.author[0]}
        </div>
        <div>
          <p className="text-ink-300 font-semibold text-sm">{recommendation.author}</p>
          <p className="text-ink-600 text-[11px]">{recommendation.role} at <span className="text-brass-600">{recommendation.company}</span></p>
        </div>
      </div>
      <p className="text-ink-500 text-sm leading-relaxed">&ldquo;{recommendation.text}&rdquo;</p>
    </div>
  );
}
