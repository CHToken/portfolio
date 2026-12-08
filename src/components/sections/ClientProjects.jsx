import SectionHeading from '../ui/SectionHeading';
import ProjectIndex from '../ui/ProjectIndex';
import clientProjects from '../../data/clientProjects';

export default function ClientProjects() {
  return (
    <section id="client-work" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Client Work"
          title="Client platforms built through TechyTro"
          subtitle="Production fintech, event ticketing, telecom VTU, and Web3 platforms delivered for clients across Nigeria."
        />
        <ProjectIndex projects={clientProjects} isClient />
      </div>
    </section>
  );
}
