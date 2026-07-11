import AnimatedSection from '../ui/AnimatedSection';

export default function RecommendationCard({ recommendation, index, isEven }) {
  return (
    <AnimatedSection delay={index * 0.15}>
      <div className="glass-hover p-8 relative">
        {/* Timeline dot */}
        <div className="hidden lg:block absolute top-8 left-0 w-3 h-3 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 ring-4 ring-surface -translate-x-1/2 z-10" />

        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-600/20 border border-indigo-500/20 flex items-center justify-center text-xl shrink-0">
            {recommendation.author[0]}
          </div>
          <div>
            <p className="text-white font-semibold">{recommendation.author}</p>
            <p className="text-white/40 text-sm">
              {recommendation.role} at{' '}
              <span className="text-indigo-400">{recommendation.company}</span>
            </p>
          </div>
        </div>

        <p className="text-white/60 text-sm leading-relaxed">
          &ldquo;{recommendation.text}&rdquo;
        </p>
      </div>
    </AnimatedSection>
  );
}
