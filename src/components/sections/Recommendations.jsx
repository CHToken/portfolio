import SectionHeading from '../ui/SectionHeading';
import RecommendationCard from '../ui/RecommendationCard';
import recommendations from '../../data/recommendations';

export default function Recommendations() {
  return (
    <section id="recommendations" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500/[0.02] to-transparent pointer-events-none" />
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          label="Recommendations"
          title="Professional Endorsements"
          subtitle="Recommendations from engineering leaders and executives."
        />
        <div className="relative">
          <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500/30 via-purple-500/30 to-pink-500/30" />
          <div className="space-y-8 lg:pl-8">
            {recommendations.map((rec, i) => (
              <RecommendationCard key={rec.id} recommendation={rec} index={i} isEven={i % 2 === 0} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
