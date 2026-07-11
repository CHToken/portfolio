import { useState } from 'react';
import { ExternalLink, ImageOff, Trophy, AlertTriangle, GitFork } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';

function ScreenshotPreview({ url, name }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const screenshotUrl = `https://api.microlink.io?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`;

  return (
    <div className="relative w-full h-44 bg-surface-100 rounded-t-2xl overflow-hidden border-b border-white/5">
      {!error ? (
        <>
          <img
            src={screenshotUrl}
            alt={`${name} screenshot`}
            onLoad={() => setLoaded(true)}
            onError={() => setError(true)}
            className={`w-full h-full object-cover transition-opacity duration-500 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          {!loaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-surface-100">
              <div className="w-6 h-6 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
            </div>
          )}
        </>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-surface-100 to-surface-200 gap-2">
          <ImageOff size={28} className="text-white/20" />
          <span className="text-white/20 text-xs font-mono px-2 text-center">{name}</span>
        </div>
      )}
    </div>
  );
}

export default function ProjectBookCard({ project, index, isClient = false }) {
  const spineClass = isClient ? 'book-spine-client' : 'book-spine';

  return (
    <AnimatedSection delay={index * 0.05} className="book-card relative group">
      <div className="book-card-inner">
        <div className={spineClass} />

        <div className="pl-4">
          <ScreenshotPreview url={project.url} name={project.name} />

          <div className="p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-base font-semibold text-white group-hover:text-indigo-400 transition-colors line-clamp-1">
                {project.name}
              </h3>
              {project.hackathon && (
                <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-mono font-medium">
                  <Trophy size={10} />
                  Hackathon
                </span>
              )}
              {project.openSource && (
                <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] font-mono font-medium">
                  <GitFork size={10} />
                  Open Source
                </span>
              )}
              {project.disclaimer && (
                <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-mono font-medium">
                  <AlertTriangle size={10} />
                  Unfunded
                </span>
              )}
              {!project.hackathon && !project.openSource && !project.disclaimer && project.featured && (
                <span className="shrink-0 px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-mono font-medium">
                  Featured
                </span>
              )}
              {project.period && (
                <span className="shrink-0 text-white/30 text-[10px] font-mono">
                  {project.period}
                </span>
              )}
            </div>

            <p className="text-white/40 text-sm leading-relaxed line-clamp-2">
              {project.tagline}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {project.stack.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded-md bg-white/5 text-white/40 text-[10px] font-mono"
                >
                  {t}
                </span>
              ))}
              {project.stack.length > 4 && (
                <span className="px-2 py-0.5 rounded-md bg-white/5 text-white/30 text-[10px] font-mono">
                  +{project.stack.length - 4}
                </span>
              )}
            </div>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 transition-colors group/link"
            >
              <span>View Project</span>
              <ExternalLink size={12} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
