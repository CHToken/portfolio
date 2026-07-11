import SectionHeading from '../ui/SectionHeading';
import SkillCategory from '../ui/SkillCategory';
import skills from '../../data/skills';

export default function SkillsClassified() {
  return (
    <section id="skills" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          label="Skills"
          title="Classified by Career Perspective"
          subtitle="Not just a list — domains where I deliver production-grade results."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-fr">
          {skills.map((group, i) => {
            const isLast = skills.length % 2 === 1 && i === skills.length - 1;
            return (
              <div key={group.category} className={`h-full ${isLast ? 'md:col-span-2 md:w-1/2 md:justify-self-center' : ''}`}>
                <SkillCategory skillGroup={group} index={i} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
