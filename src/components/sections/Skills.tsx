import { motion } from 'framer-motion';
import { skills } from '../../data/resume';
import { SectionHeading } from '../ui/SectionHeading';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export const Skills = () => {
  return (
    <section id="skills" className="py-24 relative bg-zinc-950/50">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Technical Arsenal" 
          subtitle="Technologies and tools I use to build scalable systems."
          centered
        />
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12"
        >
          {skills.map((skillGroup, idx) => (
            <motion.div 
              key={idx} 
              variants={itemVariants}
              className="glass-card rounded-2xl p-6 group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="flex items-center space-x-4 mb-6 border-b border-white/5 pb-4">
                <div className="p-3 bg-violet-500/10 rounded-lg text-violet-400 group-hover:bg-violet-500 group-hover:text-white transition-colors">
                  <skillGroup.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-white">{skillGroup.category}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((item, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1 text-sm bg-white/5 border border-white/10 rounded-full text-zinc-300 hover:text-white hover:border-violet-500/50 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
