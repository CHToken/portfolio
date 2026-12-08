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
    return <IconComponent size={15} className="shrink-0 text-ink-600 transition-colors duration-base group-hover:text-ink-500" aria-hidden="true" />;
  }
  return <span className="shrink-0 font-mono text-2xs text-ink-600" aria-hidden="true">{item.fallback || '◆'}</span>;
}

function CarouselRow({ items, reverse = false, textOnly = false, id }) {
  const displayItems = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-1">
      <ul
        id={id}
        className="flex w-max animate-scroll gap-2 whitespace-nowrap"
        style={reverse ? { animationDirection: 'reverse' } : undefined}
        aria-label={undefined}
      >
        {displayItems.map((item, i) => (
          <li
            key={`${item.name}-${i}`}
            aria-hidden={i >= items.length ? 'true' : undefined}
            className="group flex items-center gap-2 border border-ink-900 px-3 py-1.5 transition-colors duration-base hover:border-ink-700 hover:bg-paper-50"
          >
            {!textOnly && <TechLogo item={item} />}
            <span className="font-mono text-2xs text-ink-500 transition-colors duration-base group-hover:text-ink-300">
              {item.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function BrandCarousel() {
  return (
    <section id="partners" className="section-padding overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Stack & Clients"
          title="Tools I reach for, teams I've shipped with"
          subtitle="Nine years of production work across languages, runtimes, and clouds."
        />

        <div className="space-y-7">
          <div>
            <p className="mb-2.5 font-mono text-2xs uppercase tracking-[0.2em] text-ink-600">
              Core technologies
            </p>
            <CarouselRow items={brands.technologies} id="tech-stack" />
            <ul className="sr-only">
              {brands.technologies.map((item) => (
                <li key={item.name}>{item.name}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-2.5 font-mono text-2xs uppercase tracking-[0.2em] text-ink-600">
              Companies &amp; collaborations
            </p>
            <CarouselRow items={brands.clients} reverse textOnly id="client-logos" />
            <ul className="sr-only">
              {brands.clients.map((item) => (
                <li key={item.name}>{item.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
