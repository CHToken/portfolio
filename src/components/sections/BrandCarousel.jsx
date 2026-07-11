import { motion } from 'framer-motion';
import {
  SiDotnet,
  SiRust,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiNodedotjs,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiPostgresql,
  SiRedis,
  SiMongodb,
  SiMysql,
  SiDocker,
  SiKubernetes,
  SiSolana,
  SiSolidity,
  SiPytorch,
  SiLaravel,
  SiNginx,
  SiLinux,
  SiGithubactions,
  SiGraphql,
  SiCss,
  SiKotlin,
  SiAndroid,
  SiSupabase,
  SiFirebase,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import SectionHeading from '../ui/SectionHeading';
import brands from '../../data/brands';

const ICON_MAP = {
  SiDotnet,
  SiRust,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiNodedotjs,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiPostgresql,
  SiRedis,
  SiMongodb,
  SiMysql,
  SiDocker,
  SiKubernetes,
  SiSolana,
  SiSolidity,
  SiPytorch,
  SiLaravel,
  SiNginx,
  FaAws,
  SiLinux,
  SiGithubactions,
  SiGraphql,
  SiCss,
  SiKotlin,
  SiAndroid,
  SiSupabase,
  SiFirebase,
};

function TechLogo({ item }) {
  if (item.icon && ICON_MAP[item.icon]) {
    const IconComponent = ICON_MAP[item.icon];
    return (
      <IconComponent
        size={22}
        className="text-white/50 group-hover:text-white transition-colors duration-300 shrink-0"
      />
    );
  }
  if (item.logoUrl) {
    return (
      <div className="w-6 h-6 flex items-center justify-center shrink-0">
        <img
          src={item.logoUrl}
          alt={item.name}
          className="w-5 h-5 object-contain opacity-50 group-hover:opacity-100 transition-all duration-300"
          loading="lazy"
        />
      </div>
    );
  }
  return (
    <span className="text-lg shrink-0 group-hover:scale-110 transition-transform duration-300">
      {item.fallback || '◆'}
    </span>
  );
}

function CarouselRow({ items, reverse = false }) {
  const displayItems = [...items, ...items];

  return (
    <div className="overflow-hidden py-3">
      <motion.div
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="flex gap-6 whitespace-nowrap w-max"
      >
        {displayItems.map((item, i) => (
          <div
            key={`${item.name}-${i}`}
            className="flex items-center gap-2.5 px-5 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.08] hover:border-white/[0.15] transition-all duration-300 group"
          >
            <TechLogo item={item} />
            <span className="text-white/50 group-hover:text-white/70 transition-colors font-medium text-sm">
              {item.name}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function BrandCarousel() {
  return (
    <section id="partners" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Work, Clients & Projects"
          title="Where I've Made an Impact"
          subtitle="Technologies I work with daily and organizations I've delivered for."
        />

        <div className="space-y-2">
          <p className="text-white/30 text-xs font-mono uppercase tracking-widest mb-2 px-2">
            Core Technologies
          </p>
          <CarouselRow items={brands.technologies} />
          <p className="text-white/30 text-xs font-mono uppercase tracking-widest mb-2 px-2 mt-6">
            Companies & Collaborations
          </p>
          <CarouselRow items={brands.clients} reverse />
        </div>
      </div>
    </section>
  );
}
