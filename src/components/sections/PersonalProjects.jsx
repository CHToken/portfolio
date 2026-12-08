import SectionHeading from '../ui/SectionHeading';
import ProjectIndex from '../ui/ProjectIndex';
import personalProjects from '../../data/personalProjects';

export default function PersonalProjects() {
  return (
    <section id="personal-projects" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Projects"
          title="Built Independently"
          subtitle="Products and research I own end to end — payments, trading, LLMs, and tooling."
        />
        <ProjectIndex projects={personalProjects} />
      </div>
    </section>
  );
}
