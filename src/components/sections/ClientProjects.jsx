import SectionHeading from '../ui/SectionHeading';
import ProjectBookCard from '../ui/ProjectBookCard';
import clientProjects from '../../data/clientProjects';

export default function ClientProjects() {
  return (
    <section id="client-work" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Client Work"
          title="Projects We've Delivered"
          subtitle="Production applications built for clients across e-commerce, Web3, fintech, and automation."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clientProjects.map((project, i) => (
            <ProjectBookCard key={project.id} project={project} index={i} isClient />
          ))}
        </div>
      </div>
    </section>
  );
}
