import SectionHeading from '../ui/SectionHeading';
import WorkExperienceCard from '../ui/WorkExperienceCard';
import workExperience from '../../data/workExperience';

export default function WorkExperience() {
  return (
    <section id="experience" className="section-padding">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          label="Experience"
          title="Where I've Made an Impact"
          subtitle="From scaling banking infrastructure to building real-time food delivery systems."
        />

        <div className="relative pl-8">
          {/* Vertical line */}
          <div className="absolute left-[11px] top-2 bottom-0 w-px bg-ink-900" />

          {workExperience.map((exp, i) => (
            <WorkExperienceCard
              key={exp.id}
              experience={exp}
              isLast={i === workExperience.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
