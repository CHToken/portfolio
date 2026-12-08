import SectionHeading from '../ui/SectionHeading';
import ProjectIndex from '../ui/ProjectIndex';
import clientProjects from '../../data/clientProjects';

export default function ClientProjects() {
  return (
    <section id="client-work" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Client Work"
          title="Delivered Through TechyTro"
          subtitle="Production platforms for fintech, ticketing, telecom, and Web3 clients."
        />
        <ProjectIndex projects={clientProjects} isClient />
      </div>
    </section>
  );
}
