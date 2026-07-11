import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck } from 'lucide-react';
import GlowOrb from '../effects/GlowOrb';
import Typewriter from '../effects/Typewriter';
import social from '../../data/social';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <GlowOrb
          className="top-1/4 -left-20"
          color="from-indigo-500/30 to-purple-500/20"
          size={500}
        />
        <GlowOrb
          className="bottom-1/4 -right-20"
          color="from-cyan-500/30 to-emerald-500/20"
          size={450}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-8"
        >
          <BadgeCheck size={18} />
          <span>9+ Years of Engineering Excellence</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 tracking-tight"
        >
          Soledayo{' '}
          <span className="gradient-text">Fadakinte</span>
        </motion.h1>

        {/* Title Line */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-white/60 mb-4 tracking-wide"
        >
          AI Engineer · LLM Researcher · Senior Backend Engineer
        </motion.p>

        {/* Brand Name */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-base text-white/40 font-medium mb-6"
        >
          Founder of <span className="text-white/60 font-bold">TechyTro Software Development</span>
        </motion.p>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg md:text-xl text-white/40 font-mono mb-12 h-8"
        >
          <Typewriter />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#experience" className="btn-primary">
            View My Work
            <ArrowRight size={18} />
          </a>
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Connect on LinkedIn
          </a>
        </motion.div>

        {/* Contact row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-8 flex items-center justify-center gap-4 text-white/30 text-sm"
        >
          <a href={social.email.personal} className="hover:text-white/50 transition-colors">
            fadakintesoledayo@gmail.com
          </a>
          <span className="text-white/10">|</span>
          <a href={social.github} target="_blank" rel="noopener noreferrer" className="hover:text-white/50 transition-colors">
            github.com/CHToken
          </a>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-surface to-transparent pointer-events-none" />
    </section>
  );
}
