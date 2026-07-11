import SectionHeading from '../ui/SectionHeading';
import ProjectBookCard from '../ui/ProjectBookCard';
import personalProjects from '../../data/personalProjects';

export default function PersonalProjects() {
  return (
    <section id="personal-projects" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="Projects" title="Personal Projects & Research" subtitle="Products and experiments built to push engineering boundaries." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-fr">
          {personalProjects.map((project, i) => (
            <div key={project.id} className="h-full">
              <ProjectBookCard project={project} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
