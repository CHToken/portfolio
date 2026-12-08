import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

export default function AboutMe() {
  const disciplines = [
    {
      label: 'Research',
      body: 'Fine-tuned a coding-specialized LLM from Qwen 22B. Built multilingual AI systems supporting Yoruba and Nigerian Pidgin. Active in RAG, coding agents, and model evaluation.',
    },
    {
      label: 'Operations',
      body: '4+ years across time zones with distributed teams. Async-first, clear documentation, predictable delivery. Open to relocation worldwide.',
    },
  ];

  return (
    <section id="about" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="About"
          title="Senior backend engineer who kept moving up the stack"
          subtitle="Nine years building systems that move money, food, and data at scale."
        />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <p className="text-lg leading-relaxed text-ink-300 md:text-xl md:leading-relaxed">
              I started in distributed backends and never lost that bias — the system should
              hold under load and cost less as it grows. At{' '}
              <span className="text-ink-100">Miraton Matador</span> I cut cloud spend by 98%,
              from $2,500 to $60 a month, by re-architecting the pipeline rather than trimming
              features. At <span className="text-ink-100">Eatly.io</span> I took infrastructure
              from $150 to $15 in the first month and built real-time dispatch for thousands of
              riders.
            </p>
            <p className="mt-6 text-base leading-relaxed text-ink-400">
              The last two years pushed me into model work: training pipelines, evaluation,
              multilingual datasets, and the tooling that lets a model actually ship. The
              through-line is the same either way — I like problems where correctness and cost
              are both on the line.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {disciplines.map((item, i) => (
                <Reveal key={item.label} index={i} className="border-t border-ink-900 pt-4">
                  <h3 className="mb-2 font-mono text-2xs uppercase tracking-[0.18em] text-ink-600">
                    {item.label}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-400">{item.body}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal index={0} className="lg:pt-2">
            <div className="border border-ink-900 bg-paper-50 p-6">
              <h3 className="mb-4 font-mono text-2xs uppercase tracking-[0.18em] text-brass-600">
                Active research
              </h3>
              <ul className="space-y-2.5">
                {[
                  'LLM training & fine-tuning',
                  'AI coding agents',
                  'Multilingual AI systems',
                  'Retrieval-augmented generation',
                  'Model alignment & evaluation',
                  'Distributed AI infrastructure',
                  'Synthetic data generation',
                  'Developer productivity tooling',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3 text-sm leading-relaxed text-ink-400"
                  >
                    <span className="select-none font-mono text-2xs text-brass-600">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
