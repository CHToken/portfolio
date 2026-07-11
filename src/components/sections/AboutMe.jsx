import { motion } from 'framer-motion';
import { Brain, FlaskConical, Globe, Microscope } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

export default function AboutMe() {
  return (
    <section id="about" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        <SectionHeading
          label="About Me"
          title="AI Engineer, LLM Researcher & Senior Backend Engineer"
          subtitle="9 years building systems that move money, food, and data at scale."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            {
              icon: Brain,
              title: 'AI & LLM Research',
              text: 'Fine-tuned a coding-specialized LLM from Qwen 22B. Built multilingual AI systems supporting Yoruba and Nigerian Pidgin. Active in RAG, coding agents, and model evaluation.',
            },
            {
              icon: FlaskConical,
              title: 'High-Scale Engineering',
              text: 'Architected banking infrastructure serving millions of requests monthly. Reduced cloud costs by 98% at Miraton Matador and 90% at Eatly.io while scaling traffic.',
            },
            {
              icon: Globe,
              title: 'Global & Remote',
              text: '4+ years working across time zones with distributed teams. Async-first, clear documentation, predictable delivery. Open to relocation worldwide.',
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-6 text-center"
            >
              <item.icon size={28} className="text-indigo-400 mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">{item.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass-card p-8 border-indigo-500/20"
        >
          <div className="flex items-start gap-4">
            <Microscope size={32} className="text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-white font-bold text-lg mb-2">Currently Researching</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                LLM Training & Fine-Tuning · AI Coding Agents · Multilingual AI Systems · 
                Retrieval-Augmented Generation (RAG) · Model Alignment & Evaluation · 
                Distributed AI Infrastructure · Synthetic Data Generation · Developer Productivity Tooling
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
