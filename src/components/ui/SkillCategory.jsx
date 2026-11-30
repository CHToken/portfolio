import { Brain, Server, Bot, Blocks, Code } from 'lucide-react';

const SKILL_ICONS = { brain: Brain, server: Server, bot: Bot, blocks: Blocks, code: Code };

export default function SkillCategory({ skillGroup, index }) {
  const Icon = SKILL_ICONS[skillGroup.icon];
  return (
    <div className="dossier-card p-5 w-full h-full flex flex-col">
      <div className="flex items-center gap-3 mb-3">
        {Icon && <Icon size={18} strokeWidth={1.5} className="text-brass-600 shrink-0" />}
        <div>
          <h3 className="text-sm font-semibold text-ink-300">{skillGroup.category}</h3>
          <p className="text-ink-600 text-[11px] mt-0.5">{skillGroup.description}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {skillGroup.skills.map((skill) => (
          <span
            key={skill.name}
            className="inline-flex items-center px-2.5 py-1 text-sm text-ink-400 border border-ink-800 bg-paper-200/40"
          >
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
}
