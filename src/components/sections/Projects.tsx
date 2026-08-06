import { motion } from 'framer-motion';
import { projects } from '../../data/resume';
import { SectionHeading } from '../ui/SectionHeading';
import { FileText, ExternalLink } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';

export const Projects = () => {
  return (
    <section id="projects" className="py-24 relative bg-zinc-950/50">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Featured Work" 
          subtitle="Case studies of enterprise solutions and systems I've built."
        />
        
        <div className="space-y-24 mt-16">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="flex flex-col lg:flex-row gap-10 group"
            >
              <div className={`lg:w-1/2 ${idx % 2 !== 0 ? 'lg:order-2' : ''}`}>
                <div className="aspect-[4/3] rounded-2xl glass-card overflow-hidden relative group-hover:border-violet-500/30 transition-colors">
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-900/20 to-sky-900/20 mix-blend-overlay transition-opacity duration-700 opacity-0 group-hover:opacity-100 z-10" />
                  <img 
                    src={project.image} 
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
              
              <div className="lg:w-1/2 flex flex-col justify-center">
                <div className="text-violet-400 font-mono text-sm mb-2">Case Study {idx + 1}</div>
                <h3 className="text-3xl font-bold text-white mb-4">{project.name}</h3>
                
                <div className="glass p-6 rounded-xl text-zinc-400 mb-6 shadow-xl relative z-10">
                  <p className="mb-4 text-white">{project.overview}</p>
                  <div className="space-y-3 text-sm">
                    <p><strong className="text-zinc-300">Problem:</strong> {project.problem}</p>
                    <p><strong className="text-zinc-300">Solution:</strong> {project.solution}</p>
                    <p><strong className="text-zinc-300">Result:</strong> {project.results}</p>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-xs font-mono text-sky-400">
                      {t} {i < project.tech.length - 1 && '—'}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4">
                  {project.githubUrl === '#' ? (
                    <span className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-zinc-400 text-sm font-medium">
                      <FileText size={16} className="text-zinc-500" />
                      Proprietary Enterprise Project
                    </span>
                  ) : (
                    <>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-2 glass rounded-full hover:bg-white/10 transition-colors text-white group/btn" aria-label="GitHub">
                        <Github size={20} className="group-hover/btn:text-violet-400 transition-colors" />
                      </a>
                      {project.demoUrl !== '#' && (
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="p-2 glass rounded-full hover:bg-white/10 transition-colors text-white group/btn" aria-label="Live Demo">
                          <ExternalLink size={20} className="group-hover/btn:text-sky-400 transition-colors" />
                        </a>
                      )}
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
