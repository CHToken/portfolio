import { motion } from 'framer-motion';
import { Brain, Server, Blocks, Bot, Code, Cloud } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import services from '../../data/services';

const serviceIcons = {
  brain: Brain,
  server: Server,
  blocks: Blocks,
  bot: Bot,
  code: Code,
  cloud: Cloud,
};

export default function Services() {
  return (
    <section id="services" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Services"
          title="What TechyTro Offers"
          subtitle="From AI consulting to full-stack product delivery — we build solutions that drive business outcomes."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const Icon = serviceIcons[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass-card p-6 hover:bg-white/[0.06] hover:border-emerald-500/20 transition-all duration-300 group"
              >
                <div className="mb-4 text-emerald-400 group-hover:scale-110 transition-transform duration-300">
                  {Icon && <Icon size={32} strokeWidth={1.5} />}
                </div>
                <h3 className="text-white font-bold text-lg mb-2 group-hover:text-emerald-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
