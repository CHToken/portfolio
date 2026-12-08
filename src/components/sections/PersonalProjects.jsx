import SectionHeading from '../ui/SectionHeading';
import ProjectIndex from '../ui/ProjectIndex';
import personalProjects from '../../data/personalProjects';

export default function PersonalProjects() {
  return (
    <section id="personal-projects" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Projects"
          title="AI, payments and trading projects"
          subtitle="Products and research I own end to end — Solana payments, low-latency trading bots, LLM fine-tuning, and developer tooling."
        />
        <ProjectIndex projects={personalProjects} />
      </div>
    </section>
  );
}
