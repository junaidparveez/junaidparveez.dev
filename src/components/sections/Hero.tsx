import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { personalInfo } from "../../data/resume";
import { ArrowRight, Download, Terminal } from "lucide-react";

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-2 mb-6"
          >
            <Terminal size={20} className="text-violet-400" />
            <span className="text-zinc-400 font-mono tracking-wider text-sm uppercase">
              Hello World
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-6 leading-tight"
          >
            I build{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-sky-400">
              enterprise-grade
            </span>
            <br /> AI systems.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xl md:text-2xl text-zinc-400 mb-10 max-w-2xl leading-relaxed"
          >
            I'm{" "}
            <span className="text-white font-medium">{personalInfo.name}</span>,
            a {personalInfo.title} specializing in scalable backend
            architectures and AI-powered solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              to="projects"
              smooth={true}
              duration={500}
              offset={-80}
              className="cursor-pointer group flex items-center space-x-2 bg-white text-zinc-950 px-8 py-4 rounded-full font-medium hover:bg-zinc-200 transition-colors hover-target"
            >
              <span>View Projects</span>
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>

            <a
              href="/Backend_Software_engineer_Junaid.pdf"
              download="Junaid_Parveez_Resume.pdf"
              className="group flex items-center space-x-2 glass px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-colors hover-target text-white"
            >
              <Download
                size={18}
                className="text-zinc-400 group-hover:text-white transition-colors"
              />
              <span>Download Resume</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-zinc-500 text-sm mb-2 font-mono">Scroll</span>
        <div className="w-[1px] h-12 bg-zinc-800 relative overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute inset-0 bg-violet-500"
          />
        </div>
      </motion.div>
    </section>
  );
};
