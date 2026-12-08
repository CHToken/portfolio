import { ArrowRight, Github } from 'lucide-react';
import Typewriter from '../effects/Typewriter';
import ProofLedger from '../ui/ProofLedger';
import social from '../../data/social';
import meImg from '../../assets/images/me-removebg-preview.png';

export default function Hero() {
  return (
    <section id="home" className="relative px-6 pt-28 md:px-12 md:pt-36 lg:px-20 lg:pt-40">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-stretch lg:justify-between lg:gap-14">
          <div className="max-w-3xl lg:flex lg:flex-col">
            <div className="mb-8 flex items-center gap-3">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass-500 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brass-500" />
              </span>
              <p className="font-mono text-2xs uppercase tracking-[0.2em] text-ink-500">
                Available for senior AI &amp; backend roles
              </p>
            </div>

            <h1 className="font-display text-[clamp(3.75rem,11vw,8.5rem)] font-normal leading-[0.88] tracking-[-0.03em] text-ink-100">
              Soledayo
              <br />
              <span className="italic text-ink-200">Fadakinte</span>
            </h1>

            <p className="mt-9 max-w-xl text-base leading-relaxed text-ink-400 md:text-lg md:leading-relaxed">
              I build AI systems and backend infrastructure that carries money, food, and data
              at scale — then cut the cost of running them. Six years, three continents,
              one obsession with systems that hold under load.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <p className="whitespace-nowrap font-mono text-xs text-brass-600">
                <Typewriter />
              </p>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:mt-auto lg:pt-10">
              <a href="#experience" className="btn-primary">
                Read the work
                <ArrowRight size={14} />
              </a>
              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                LinkedIn
              </a>
              <a
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-1 py-3 font-mono text-xs text-ink-600 transition-colors duration-fast hover:text-ink-300"
                aria-label="GitHub profile"
              >
                <Github size={14} />
                CHToken
              </a>
            </div>
          </div>

          {/* The cutout stands on the column's baseline; no frame, no plate. */}
          <div className="flex shrink-0 flex-col justify-end lg:w-[24rem] xl:w-[28rem]">
            <img
              src={meImg}
              alt="Soledayo Fadakinte"
              width="479"
              height="521"
              className="mx-auto h-[22rem] w-auto object-contain object-bottom [mask-image:linear-gradient(to_bottom,#000_78%,transparent_99%)] md:h-[26rem] lg:mx-0 lg:h-auto lg:max-h-[32rem] lg:w-full"
            />
            <p className="mt-3 border-t border-ink-900 pt-3 font-mono text-2xs uppercase leading-relaxed tracking-[0.14em] text-ink-600">
              Founder · TechyTro Software Development
              <br />
              Lagos, Nigeria
            </p>
          </div>
        </div>

        <div className="mt-16 md:mt-20">
          <ProofLedger />
        </div>
      </div>
    </section>
  );
}
