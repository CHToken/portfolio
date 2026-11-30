import { useState } from 'react';
import { ExternalLink, Trophy, GitFork, AlertTriangle } from 'lucide-react';

function ProjectPreview({ project }) {
  const { id, name, url } = project;
  const [failed, setFailed] = useState(false);
  const hostname = url ? new URL(url).hostname.replace('www.', '') : null;
  const favicon = hostname ? `https://www.google.com/s2/favicons?domain=${hostname}&sz=32` : null;
  const snapshot = url && id ? `${import.meta.env.BASE_URL}project-previews/${id}.jpg` : null;

  return (
    <div className="relative w-full h-36 bg-paper-300 border-b border-ink-900 overflow-hidden">
      {snapshot && !failed ? (
        <img
          src={snapshot}
          alt={`${name} preview`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center">
            {favicon && <img src={favicon} alt="" className="w-7 h-7 mx-auto mb-1.5 opacity-40" />}
            <span className="text-ink-600 text-[11px] font-mono">{hostname || name}</span>
          </div>
        </div>
      )}
      {hostname && (
        <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 text-[9px] font-mono text-ink-700 bg-paper-300/90 border border-ink-900/20">
          {hostname}
        </span>
      )}
    </div>
  );
}

export default function ProjectBookCard({ project, index, isClient = false }) {
  return (
    <div className="dossier-card-hover overflow-hidden p-0 flex flex-col h-full">
      <ProjectPreview project={project} />

      <div className="p-4 space-y-3 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold text-ink-200 line-clamp-1">{project.name}</h3>
          {project.hackathon && (
            <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono uppercase text-amber-500 border border-amber-500/20">
              <Trophy size={9} />Hackathon
            </span>
          )}
          {project.openSource && (
            <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono uppercase text-brass-500 border border-brass-600/20">
              <GitFork size={9} />Open
            </span>
          )}
          {project.disclaimer && (
            <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono uppercase text-red-400 border border-red-500/20">
              <AlertTriangle size={9} />Unfunded
            </span>
          )}
        </div>

        <p className="text-ink-500 text-xs leading-relaxed line-clamp-2">{project.tagline}</p>

        <div className="flex flex-wrap gap-1 mt-auto">
          {project.stack.slice(0, 3).map((t) => (
            <span key={t} className="px-2 py-0.5 text-[10px] font-mono text-ink-600 border border-ink-900">{t}</span>
          ))}
          {project.stack.length > 3 && (
            <span className="px-2 py-0.5 text-[10px] font-mono text-ink-700 border border-ink-900">+{project.stack.length - 3}</span>
          )}
        </div>

        {project.url && (
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-brass-600 hover:text-brass-400 transition-colors focus:outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-brass-600">
            <span>Visit</span>
            <ExternalLink size={10} />
          </a>
        )}
      </div>
    </div>
  );
}
