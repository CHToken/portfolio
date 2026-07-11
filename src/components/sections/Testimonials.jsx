import SectionHeading from '../ui/SectionHeading';
import TestimonialCard from '../ui/TestimonialCard';
import testimonials from '../../data/testimonials';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="Testimonials" title="What People Say" subtitle="Feedback from founders, CTOs, and engineering leaders." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t) => <TestimonialCard key={t.id} testimonial={t} />)}
        </div>
      </div>
    </section>
  );
}
