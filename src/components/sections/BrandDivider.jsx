import { motion } from 'framer-motion';
import { BadgeCheck, MapPin } from 'lucide-react';
import logoImg from '../../assets/images/t-logo.png';

export default function BrandDivider() {
  return (
    <section id="techytro" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface via-emerald-950/10 to-surface pointer-events-none" />

      {/* Animated line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: 'easeInOut' }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
      />

      <div className="max-w-3xl mx-auto px-6 text-center relative">
        <motion.img
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          src={logoImg}
          alt="TechyTro"
          className="h-12 md:h-16 w-auto mx-auto mb-6"
        />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-3xl md:text-5xl font-bold text-white mb-4"
        >
          <span className="gradient-text-cyan">TechyTro</span> Software Development
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-white/50 text-lg mb-6"
        >
          A registered software development company based in Nigeria, delivering
          production-grade solutions for global clients.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm font-mono">
            <BadgeCheck size={14} />
            Registered in Nigeria
          </span>
          <span className="inline-flex items-center gap-1.5 text-white/40 text-sm">
            <MapPin size={14} />
            Serving clients worldwide
          </span>
        </motion.div>
      </div>
    </section>
  );
}
