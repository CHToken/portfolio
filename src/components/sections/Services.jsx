import { Brain, Server, Blocks, Bot, Code, Cloud } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import services from '../../data/services';

const serviceIcons = { brain: Brain, server: Server, blocks: Blocks, bot: Bot, code: Code, cloud: Cloud };

export default function Services() {
  return (
    <section id="services" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <SectionHeading label="Services" title="What TechyTro Offers" subtitle="From AI consulting to full-stack product delivery." />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map((service) => {
            const Icon = serviceIcons[service.icon];
            return (
              <div key={service.id} className="dossier-card-hover p-5">
                <div className="flex items-start gap-4">
                  {Icon && <Icon size={22} strokeWidth={1.5} className="text-brass-600 shrink-0 mt-0.5" />}
                  <div>
                    <h3 className="text-sm font-semibold text-ink-200 mb-1">{service.title}</h3>
                    <p className="text-ink-500 text-xs leading-relaxed">{service.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
