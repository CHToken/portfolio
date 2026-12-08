import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import WorkExperienceCard from '../ui/WorkExperienceCard';
import workExperience from '../../data/workExperience';

export default function WorkExperience() {
  return (
    <section id="experience" className="section-padding overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Experience"
          title="Backend engineering and infrastructure roles"
          subtitle="Six years across banking infrastructure, real-time food delivery, escrow payments, and freelance full-stack work."
        />

        <div className="relative">
          <div className="absolute bottom-0 left-0 top-0 hidden w-px bg-ink-900 lg:block lg:left-1/2 lg:-translate-x-1/2" />

          <div className="space-y-6 lg:space-y-8">
            {workExperience.map((exp, i) => {
              const left = i % 2 === 0;
              return (
                <div
                  key={exp.id}
                  className="relative lg:grid lg:grid-cols-[1fr_4rem_1fr] lg:items-stretch"
                >
                  <Reveal
                    index={i}
                    className={left ? 'lg:col-start-1 lg:pr-2' : 'lg:col-start-3 lg:pl-2'}
                  >
                    <WorkExperienceCard experience={exp} />
                  </Reveal>

                  <div className="hidden lg:col-start-2 lg:flex lg:items-start lg:justify-center lg:pt-8">
                    <Reveal index={i}>
                      <div className="relative z-10 flex h-10 w-10 items-center justify-center border border-brass-600/40 bg-paper">
                        <span className="font-mono text-2xs tabular-nums text-brass-600">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </Reveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
