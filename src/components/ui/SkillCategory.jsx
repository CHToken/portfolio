import { motion } from 'framer-motion';
import { Brain, Server, Bot, Blocks, Code } from 'lucide-react';

const SKILL_ICONS = {
  brain: Brain,
  server: Server,
  bot: Bot,
  blocks: Blocks,
  code: Code,
};

export default function SkillCategory({ skillGroup, index }) {
  const Icon = SKILL_ICONS[skillGroup.icon];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card p-6"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="text-indigo-400">
          {Icon && <Icon size={28} strokeWidth={1.5} />}
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">{skillGroup.category}</h3>
          <p className="text-white/40 text-xs mt-0.5">{skillGroup.description}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {skillGroup.skills.map((skill) => (
          <span
            key={skill.name}
            className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-white/70 text-sm hover:bg-indigo-500/10 hover:border-indigo-500/30 hover:text-white transition-all duration-300 cursor-default"
          >
            {skill.name}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
