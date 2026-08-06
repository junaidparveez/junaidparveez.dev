import { motion } from 'framer-motion';
import { experience } from '../../data/resume';
import { SectionHeading } from '../ui/SectionHeading';
import { Briefcase } from 'lucide-react';

export const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Experience" 
          subtitle="My professional journey."
        />
        
        <div className="mt-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
          {experience.map((exp, idx) => (
            <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active mb-16 last:mb-0">
              {/* Timeline dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-zinc-950 bg-violet-500 text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow z-10">
                <Briefcase size={16} />
              </div>
              
              {/* Content Box */}
              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 md:p-8 rounded-2xl"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-xl text-white">{exp.role}</h3>
                    <div className="text-violet-400 font-medium">{exp.company}</div>
                  </div>
                  <time className="text-sm text-zinc-400 mt-2 md:mt-0 bg-white/5 px-3 py-1 rounded-full border border-white/10 self-start md:self-auto">{exp.duration}</time>
                </div>
                
                <ul className="mt-6 space-y-3 text-zinc-400">
                  {exp.responsibilities.map((resp, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-sky-400 mt-1.5">•</span>
                      <span className="leading-relaxed">{resp}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-6 flex flex-wrap gap-2 pt-6 border-t border-white/5">
                  {exp.tech.map((t, i) => (
                    <span key={i} className="text-xs font-mono text-zinc-300 bg-white/5 px-2 py-1 rounded border border-white/5">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
