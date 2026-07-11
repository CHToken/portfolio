import {
  SiDotnet, SiRust, SiTypescript, SiJavascript, SiPython, SiNodedotjs,
  SiReact, SiNextdotjs, SiTailwindcss, SiPostgresql, SiRedis, SiMongodb,
  SiMysql, SiDocker, SiKubernetes, SiSolana, SiSolidity, SiPytorch,
  SiLaravel, SiNginx, SiLinux, SiGithubactions, SiGraphql, SiCss,
  SiKotlin, SiAndroid, SiSupabase, SiFirebase,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import SectionHeading from '../ui/SectionHeading';
import brands from '../../data/brands';

const ICON_MAP = {
  SiDotnet, SiRust, SiTypescript, SiJavascript, SiPython, SiNodedotjs,
  SiReact, SiNextdotjs, SiTailwindcss, SiPostgresql, SiRedis, SiMongodb,
  SiMysql, SiDocker, SiKubernetes, SiSolana, SiSolidity, SiPytorch,
  SiLaravel, SiNginx, SiLinux, SiGithubactions, SiGraphql, SiCss,
  SiKotlin, SiAndroid, SiSupabase, SiFirebase, FaAws,
};

function TechLogo({ item }) {
  if (item.icon && ICON_MAP[item.icon]) {
    const IconComponent = ICON_MAP[item.icon];
    return <IconComponent size={16} className="text-ink-600 group-hover:text-ink-400 transition-colors duration-200 shrink-0" />;
  }
  return <span className="text-xs text-ink-600 group-hover:text-ink-400 shrink-0 font-mono">{item.fallback || '◆'}</span>;
}

function CarouselRow({ items, reverse = false, textOnly = false }) {
  const displayItems = [...items, ...items];

  return (
    <div className="overflow-hidden py-2">
      <div className="flex gap-3 whitespace-nowrap animate-scroll" style={reverse ? { animationDirection: 'reverse' } : {}}>
        <div className="flex gap-3 shrink-0">
          {displayItems.map((item, i) => (
            <div key={`${item.name}-${i}`} className="flex items-center gap-2 px-3 py-1.5 border border-ink-900 hover:border-ink-700 hover:bg-paper-50 transition-colors duration-200 group">
              {!textOnly && <TechLogo item={item} />}
              <span className="text-ink-500 text-[11px] font-mono group-hover:text-ink-300 transition-colors">{item.name}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-3 shrink-0">
          {displayItems.map((item, i) => (
            <div key={`${item.name}-dup-${i}`} className="flex items-center gap-2 px-3 py-1.5 border border-ink-900 hover:border-ink-700 hover:bg-paper-50 transition-colors duration-200 group">
              {!textOnly && <TechLogo item={item} />}
              <span className="text-ink-500 text-[11px] font-mono group-hover:text-ink-300 transition-colors">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function BrandCarousel() {
  return (
    <section id="partners" className="section-padding overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="Stack & Clients" title="Where I've Made an Impact" subtitle="Technologies and organizations I've delivered for." />
        <div className="space-y-8">
          <div>
            <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-ink-600 mb-2">Core Technologies</p>
            <CarouselRow items={brands.technologies} />
          </div>
          <div>
            <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-ink-600 mb-2">Companies & Collaborations</p>
            <CarouselRow items={brands.clients} reverse textOnly />
          </div>
        </div>
      </div>
    </section>
  );
}
