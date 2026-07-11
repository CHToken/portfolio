import SectionHeading from '../ui/SectionHeading';

export default function AboutMe() {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          label="About"
          title="Senior Backend Engineer & AI Researcher"
          subtitle="9 years building systems that move money, food, and data at scale."
        />

        <div className="space-y-8">
          <div className="dossier-card border-l-[3px] border-l-brass-600">
            <h3 className="text-sm font-mono uppercase tracking-wider text-ink-500 mb-2">Primary Discipline</h3>
            <p className="text-ink-300 text-base leading-relaxed">
              High-scale distributed systems. Architected banking infrastructure serving millions
              of requests monthly. Reduced cloud costs by 98% at Miraton Matador and 90% at
              Eatly.io — not by cutting features, by designing systems that cost less as they grow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="dossier-card">
              <h3 className="text-sm font-mono uppercase tracking-wider text-ink-500 mb-2">Research</h3>
              <p className="text-ink-400 text-sm leading-relaxed">
                Fine-tuned a coding-specialized LLM from Qwen 22B. Built multilingual AI systems
                supporting Yoruba and Nigerian Pidgin. Active in RAG, coding agents, and model evaluation.
              </p>
            </div>

            <div className="dossier-card">
              <h3 className="text-sm font-mono uppercase tracking-wider text-ink-500 mb-2">Operations</h3>
              <p className="text-ink-400 text-sm leading-relaxed">
                4+ years working across time zones with distributed teams. Async-first, clear documentation,
                predictable delivery. Open to relocation worldwide.
              </p>
            </div>
          </div>

          <div className="dossier-card border-l-[3px] border-l-brass-600">
            <h3 className="text-sm font-mono uppercase tracking-wider text-ink-500 mb-2">Active Research</h3>
            <p className="text-ink-400 text-sm leading-relaxed font-mono">
              LLM Training & Fine-Tuning · AI Coding Agents · Multilingual AI Systems ·
              RAG · Model Alignment & Evaluation · Distributed AI Infrastructure ·
              Synthetic Data Generation · Developer Productivity Tooling
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
