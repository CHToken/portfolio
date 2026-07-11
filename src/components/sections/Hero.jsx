import { ArrowRight, Github } from 'lucide-react';
import Typewriter from '../effects/Typewriter';
import social from '../../data/social';
import meImg from '../../assets/images/me-removebg-2.png';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center px-6 md:px-12 lg:px-20 pt-24 pb-16">
      <div className="max-w-6xl mx-auto w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        {/* Left: Content */}
        <div className="flex-1">
          <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-ink-600 mb-8">
            Soledayo Fadakinte
          </p>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-ink-100 mb-6 leading-[1.05] tracking-tight">
            AI Engineer, LLM Researcher<br />
            <span className="font-semibold text-brass-500">&amp; Backend Architect</span>
          </h1>

          <div className="flex items-center gap-3 mb-10">
            <div className="h-px flex-1 bg-ink-900" />
            <p className="text-sm font-mono text-ink-500 whitespace-nowrap">
              <Typewriter />
            </p>
            <div className="h-px flex-1 bg-ink-900" />
          </div>

          <p className="text-ink-500 text-base mb-10 max-w-lg leading-relaxed">
            Founder, <span className="text-ink-300 font-medium">TechyTro Software Development</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-12">
            <a href="#experience" className="btn-primary">
              View Work
              <ArrowRight size={14} />
            </a>
            <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline">
              LinkedIn
            </a>
          </div>

          <hr className="section-rule mb-6" />

          <div className="flex items-center gap-x-6 gap-y-1 text-xs font-mono text-ink-600">
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-ink-400 transition-colors"
              aria-label="GitHub"
            >
              <Github size={14} />
              <span>github.com/CHToken</span>
            </a>
          </div>
        </div>

        {/* Right: Photo */}
        <div className="flex-shrink-0 w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 border border-ink-800 overflow-hidden">
          <img src={meImg} alt="Soledayo Fadakinte" className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
}
