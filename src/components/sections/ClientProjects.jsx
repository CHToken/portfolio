import SectionHeading from '../ui/SectionHeading';
import ProjectBookCard from '../ui/ProjectBookCard';
import clientProjects from '../../data/clientProjects';

export default function ClientProjects() {
  return (
    <section id="client-work" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="Client Work" title="Projects We've Delivered" subtitle="Production applications for e-commerce, Web3, fintech, and automation." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-fr">
          {clientProjects.map((project, i) => (
            <div key={project.id} className="h-full">
              <ProjectBookCard project={project} index={i} isClient />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
