import { motion } from 'framer-motion';
import { achievements } from '../../data/resume';
import { SectionHeading } from '../ui/SectionHeading';
import { Award } from 'lucide-react';

export const Achievements = () => {
  return (
    <section id="achievements" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Achievements" 
          subtitle="Milestones and recognition."
        />
        
        <div className="grid grid-cols-1 max-w-2xl mx-auto gap-8 mt-12">
          {achievements.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-8 rounded-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 group-hover:scale-110 transition-all duration-500 pointer-events-none">
                <Award size={120} />
              </div>
              
              <div className="flex items-center gap-4 mb-4 relative z-10">
                <div className="p-3 bg-gradient-to-br from-violet-500 to-sky-500 rounded-xl text-white shadow-lg">
                  <Award size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <div className="text-sky-400 font-medium text-sm">{item.organization}</div>
                </div>
              </div>
              
              <p className="text-zinc-400 relative z-10 leading-relaxed mb-6">
                {item.description}
              </p>

              {item.image && (
                <a 
                  href={item.image} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-white text-sm font-medium transition-colors relative z-10"
                >
                  View Certificate
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
