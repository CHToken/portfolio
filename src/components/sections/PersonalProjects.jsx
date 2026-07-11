import SectionHeading from '../ui/SectionHeading';
import ProjectBookCard from '../ui/ProjectBookCard';
import personalProjects from '../../data/personalProjects';

export default function PersonalProjects() {
  return (
    <section id="personal-projects" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Side Projects"
          title="Personal Projects & Research"
          subtitle="Products and experiments I've built to push my engineering boundaries and explore new domains."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {personalProjects.map((project, i) => (
            <ProjectBookCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
