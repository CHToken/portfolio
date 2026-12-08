import { Brain, Server, Bot, Blocks, Code } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import skills from '../../data/skills';

const SKILL_ICONS = { brain: Brain, server: Server, bot: Bot, blocks: Blocks, code: Code };

export default function SkillsClassified() {
  return (
    <section id="skills" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Skills"
          title="AI engineering, distributed systems and automation"
          subtitle="Five domains where I own the outcome end to end — LLM fine-tuning, high-scale backend, trading bots, Web3, and full-stack delivery."
        />

        <div className="border-t border-ink-900">
          {skills.map((group, i) => {
            const Icon = SKILL_ICONS[group.icon];
            return (
              <Reveal
                key={group.category}
                index={i}
                as="article"
                className="group border-b border-ink-900 py-7 transition-colors duration-base hover:bg-paper-100 md:grid md:grid-cols-[2.5rem_minmax(0,1fr)_minmax(0,1.6fr)] md:gap-x-8"
              >
                <span className="mb-3 block font-mono text-2xs tabular-nums text-ink-600 md:mb-0 md:pt-1.5">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="md:pr-6">
                  <h3 className="flex items-center gap-2.5 text-base font-medium text-ink-200 md:text-lg">
                    {Icon && (
                      <Icon size={16} strokeWidth={1.5} className="shrink-0 text-brass-600" />
                    )}
                    {group.category}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-500">
                    {group.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-x-2 gap-y-1.5 md:mt-0 md:pt-1">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="border border-ink-900 px-2.5 py-1 font-mono text-2xs leading-relaxed text-ink-500 transition-colors duration-base group-hover:border-ink-800 group-hover:text-ink-400"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
