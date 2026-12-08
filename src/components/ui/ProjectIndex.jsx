import { useState } from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

function previewSrc(id) {
  return `${import.meta.env.BASE_URL}project-previews/${id}.jpg`;
}

function Preview({ project }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="flex h-full flex-col">
      <div className="relative flex-1 overflow-hidden border border-ink-900 bg-paper-100">
        {!failed ? (
          <img
            src={previewSrc(project.id)}
            alt={`${project.name} interface`}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-mono text-2xs uppercase tracking-[0.2em] text-ink-600">
              {project.name}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-start justify-between gap-4 border-x border-b border-ink-900 bg-paper-50 p-4">
        <div className="min-w-0">
          <p className="font-mono text-2xs uppercase tracking-[0.18em] text-ink-600">
            {project.name}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-ink-500">{project.tagline}</p>
        </div>
        {project.url && (
          <span className="flex shrink-0 items-center gap-1 font-mono text-2xs uppercase tracking-[0.16em] text-brass-500">
            Visit <ArrowUpRight size={11} aria-hidden="true" />
          </span>
        )}
      </div>
    </div>
  );
}

export default function ProjectIndex({ projects, isClient = false }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = projects[activeIndex];

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12 xl:gap-16">
      <ol className="border-t border-ink-900">
        {projects.map((project, i) => {
          const isActive = i === activeIndex;
          const Row = project.url ? 'a' : 'div';

          return (
            <li key={project.id} className="border-b border-ink-900">
              <Row
                {...(project.url
                  ? { href: project.url, target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                onMouseEnter={() => setActiveIndex(i)}
                onFocus={() => setActiveIndex(i)}
                aria-current={isActive ? 'true' : undefined}
                className="group grid grid-cols-[2rem_1fr] items-baseline gap-x-4 py-5 outline-none transition-colors duration-base hover:bg-paper-100 focus-visible:bg-paper-100 focus-visible:outline focus-visible:outline-1 focus-visible:outline-brass-600 md:grid-cols-[2.5rem_1fr_auto]"
              >
                <span
                  className={`font-mono text-2xs tabular-nums transition-colors duration-base ${
                    isActive ? 'text-brass-500' : 'text-ink-600'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

                <span className="min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-3">
                    <span
                      className={`text-lg font-medium leading-tight transition-colors duration-base md:text-xl ${
                        isActive ? 'text-ink-100' : 'text-ink-300'
                      }`}
                    >
                      {project.name}
                    </span>
                    {project.period && (
                      <span className="font-mono text-2xs uppercase tracking-[0.16em] text-ink-600">
                        {project.period}
                      </span>
                    )}
                  </span>

                  <span className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="max-w-xl text-sm leading-relaxed text-ink-500">
                      {project.tagline}
                    </span>
                    {(project.hackathon || project.openSource) && (
                      <span className="font-mono text-2xs uppercase tracking-[0.16em] text-brass-600 md:hidden">
                        {project.hackathon ? 'Hackathon' : 'Open source'}
                      </span>
                    )}
                  </span>

                  <span className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-2xs uppercase tracking-[0.14em] text-ink-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </span>

                  <span className="mt-3 block lg:hidden">
                    <span className="block aspect-[16/10] overflow-hidden border border-ink-900">
                      <img
                        src={previewSrc(project.id)}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </span>
                  </span>
                </span>

                <span className="hidden items-center self-start pt-1 md:flex">
                  <span className="flex items-center gap-3 font-mono text-2xs uppercase tracking-[0.16em] text-brass-600">
                    {project.hackathon && <span>Hackathon</span>}
                    {project.openSource && <span>Open source</span>}
                    {!project.hackathon && !project.openSource && project.url && (
                      <ExternalLink
                        size={13}
                        className={`transition-colors duration-base ${
                          isActive ? 'text-brass-500' : 'text-ink-600'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </span>
                </span>
              </Row>
            </li>
          );
        })}
      </ol>

      <div className="hidden lg:block">
        <div className="sticky top-24 h-[26rem]">
          <div className="relative h-full">
            {projects.map((project, i) => (
              <div
                key={project.id}
                className={`absolute inset-0 transition-opacity duration-base ease-out ${
                  i === activeIndex ? 'opacity-100' : 'opacity-0'
                }`}
                aria-hidden="true"
              >
                <Preview project={project} />
              </div>
            ))}
          </div>
          <p className="mt-3 font-mono text-2xs uppercase tracking-[0.2em] text-ink-600">
            {isClient ? 'Client delivery' : 'Built independently'} · {projects.length} projects
          </p>
        </div>
      </div>

      <p className="sr-only">Selected project: {active.name}</p>
    </div>
  );
}
