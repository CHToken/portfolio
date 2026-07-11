import SectionHeading from '../ui/SectionHeading';
import SkillCategory from '../ui/SkillCategory';
import skills from '../../data/skills';

export default function SkillsClassified() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="Skills & Expertise"
          title="Classified by Career Perspective"
          subtitle="Not just a list of technologies — these are domains where I deliver production-grade results."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {skills.map((group, i) => (
            <SkillCategory key={group.category} skillGroup={group} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
