import { motion } from 'framer-motion';

import { SectionHeading } from '../ui/SectionHeading';
import { Code2, Database, Cpu } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="About Me" 
          subtitle="My journey in engineering scalable solutions."
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="prose prose-invert prose-lg text-zinc-400">
              <p className="mb-6 leading-relaxed">
                As a Software Developer with a strong foundation in <span className="text-white font-medium">Java, Spring Boot, and enterprise architecture</span>, my passion lies in building systems that solve complex problems at scale.
              </p>
              <p className="mb-6 leading-relaxed">
                My journey spans across creating dynamic Workflow Engines, robust Reporting tools, and developing comprehensive HRMS platforms. Recently, I've deeply focused on <span className="text-white font-medium">Agentic AI Systems</span>, integrating large language models like OpenAI and Ollama with enterprise data using RAG (Retrieval-Augmented Generation) architectures.
              </p>
              <p className="leading-relaxed">
                I believe in writing clean, modular code and designing reusable platform services that accelerate product development across the board.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: Database, label: "Enterprise Software" },
                { icon: Cpu, label: "AI Integration" },
                { icon: Code2, label: "System Design" }
              ].map((item, i) => (
                <div key={i} className="glass p-4 rounded-xl flex flex-col items-center justify-center text-center">
                  <item.icon size={24} className="text-violet-400 mb-3" />
                  <span className="text-sm font-medium text-white">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl glass-card overflow-hidden relative flex items-center justify-center group">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-sky-500/20 mix-blend-overlay group-hover:opacity-100 transition-opacity opacity-50 z-10" />
              <div className="absolute w-full h-full border border-white/10 rounded-2xl z-20 pointer-events-none" />
              <img 
                src="/profile.jpg" 
                alt="Junaid Parveez" 
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-105"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
