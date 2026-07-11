import SectionHeading from '../ui/SectionHeading';
import RecommendationCard from '../ui/RecommendationCard';
import recommendations from '../../data/recommendations';

export default function Recommendations() {
  return (
    <section id="recommendations" className="section-padding">
      <div className="max-w-3xl mx-auto">
        <SectionHeading label="Endorsements" title="Professional Recommendations" subtitle="From engineering leaders and executives." />
        <div className="relative">
          <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-px bg-ink-900" />
          <div className="space-y-5 lg:pl-8">
            {recommendations.map((rec) => <RecommendationCard key={rec.id} recommendation={rec} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
