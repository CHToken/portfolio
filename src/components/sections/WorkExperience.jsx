import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import WorkExperienceCard from '../ui/WorkExperienceCard';
import workExperience from '../../data/workExperience';

export default function WorkExperience() {
  return (
    <section id="experience" className="section-padding overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="Experience"
          title="Where I've Made an Impact"
          subtitle="From scaling banking infrastructure to building real-time food delivery systems."
        />

        <div className="relative">
          {/* Center spine on desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-ink-900 -translate-x-1/2" />

          <div className="space-y-8 lg:space-y-0">
            {workExperience.map((exp, i) => {
              const left = i % 2 === 0;
              return (
                <div key={exp.id} className="relative lg:grid lg:grid-cols-[1fr_4rem_1fr] lg:items-stretch">
                  <div className={left ? 'lg:col-start-1 lg:pr-2' : 'lg:col-start-3 lg:pl-2'}>
                    <WorkExperienceCard experience={exp} />
                  </div>

                  {/* Timeline node */}
                  <div className="hidden lg:flex lg:col-start-2 items-start justify-center pt-8">
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                      className="relative z-10 flex items-center justify-center w-10 h-10 border border-brass-600/40 bg-paper"
                    >
                      <span className="text-[10px] font-mono text-brass-600">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </motion.div>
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
