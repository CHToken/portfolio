import SectionHeading from '../ui/SectionHeading';
import WorkExperienceCard from '../ui/WorkExperienceCard';
import workExperience from '../../data/workExperience';

export default function WorkExperience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-500/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        <SectionHeading
          label="Work Experience"
          title="Where I've Made an Impact"
          subtitle="From scaling banking infrastructure to building real-time food delivery systems, each role has sharpened my ability to deliver at any scale."
        />

        <div className="relative">
          {workExperience.map((exp, i) => (
            <WorkExperienceCard
              key={exp.id}
              experience={exp}
              index={i}
              isLast={i === workExperience.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
