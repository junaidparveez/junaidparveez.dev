import { personalInfo } from '../../data/resume';
import { Mail } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';

export const Footer = () => {
  return (
    <footer className="bg-zinc-950 border-t border-white/10 py-12">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0">
          <h2 className="text-2xl font-bold tracking-tighter text-white">
            Junaid<span className="text-violet-400">.dev</span>
          </h2>
          <p className="text-zinc-400 mt-2 max-w-sm">
            Building scalable backend platforms and AI-powered enterprise solutions.
          </p>
        </div>
        
        <div className="flex space-x-6">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="text-zinc-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full hover-target"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-zinc-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full hover-target"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-zinc-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full hover-target"
            aria-label="Email"
          >
            <Mail size={24} />
          </a>
        </div>
      </div>
      
      <div className="container mx-auto px-6 md:px-12 mt-8 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-zinc-500">
        <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Designed & Built with React & Tailwind</p>
      </div>
    </footer>
  );
};
