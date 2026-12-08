import { Brain, Server, Blocks, Bot, Code, Cloud } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import services from '../../data/services';

const serviceIcons = { brain: Brain, server: Server, blocks: Blocks, bot: Bot, code: Code, cloud: Cloud };

export default function Services() {
  const [featured, ...rest] = services;
  const FeaturedIcon = serviceIcons[featured.icon];

  return (
    <section id="services" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Services"
          title="What TechyTro takes on"
          subtitle="From AI consulting to full product delivery — scoped, built, and shipped."
        />

        <Reveal className="border border-ink-900 bg-paper-50 p-7 md:p-10">
          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-12">
            <div>
              <span className="font-mono text-2xs uppercase tracking-[0.2em] text-brass-600">
                Most requested
              </span>
              <h3 className="mt-3 flex items-center gap-3 font-display text-2xl leading-tight text-ink-100 md:text-3xl">
                {FeaturedIcon && (
                  <FeaturedIcon size={22} strokeWidth={1.25} className="shrink-0 text-brass-600" />
                )}
                {featured.title}
              </h3>
            </div>
            <p className="text-base leading-relaxed text-ink-400 md:text-lg md:leading-relaxed">
              {featured.description}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((service, i) => {
            const Icon = serviceIcons[service.icon];
            return (
              <Reveal
                key={service.id}
                index={i}
                className="border-t border-ink-900 pt-5"
              >
                <h3 className="flex items-center gap-2.5 text-sm font-medium text-ink-200">
                  {Icon && (
                    <Icon size={15} strokeWidth={1.5} className="shrink-0 text-brass-600" />
                  )}
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {service.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
