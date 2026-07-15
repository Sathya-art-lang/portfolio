import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Terminal, Code2, ArrowDown, ExternalLink } from 'lucide-react';
import SkillsArena from './components/SkillsArena';
import TypingTitle from './components/TypingTitle';
import ExperienceTimeline from './components/ExperienceTimeline';
import ProjectCards from './components/ProjectCards';
import ContactSection from './components/ContactSection';
import MagneticButton from './components/MagneticButton';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      const sections = ['hero', 'experience', 'projects', 'contact'];
      const scrollPos = window.scrollY + 200;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#030303] text-gray-100 min-h-screen relative font-sans antialiased overflow-x-hidden select-none">
      
      {/* 1. Global Ambient Glow Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute top-[30%] right-[-10%] w-[60vw] h-[60vw] bg-purple-500/5 rounded-full blur-[150px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[10%] left-[-10%] w-[50vw] h-[50vw] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
      
      {/* Subtle background tech grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.007)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.007)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none z-0"></div>

      {/* 2. Glassmorphic Navigation Bar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/60 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center font-mono font-bold text-white shadow-glowCyan">
              S
            </div>
            <span className="font-mono text-sm tracking-wider font-bold text-white hidden sm:inline-block">
              SATHYA S
            </span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-1 sm:gap-4 font-mono text-xs md:text-sm bg-white/5 backdrop-blur-md px-4 py-2 rounded-full border border-white/5"
          >
            {['hero', 'experience', 'projects', 'contact'].map((section) => (
              <a
                key={section}
                href={`#${section}`}
                className={`px-3 py-1 rounded-full transition-colors relative uppercase tracking-wider ${
                  activeSection === section ? 'text-cyan-400 font-semibold' : 'text-gray-400 hover:text-white'
                }`}
              >
                {section}
                {activeSection === section && (
                  <motion.span 
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-white/5 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </motion.div>
        </div>
      </nav>

      {/* 3. Hero & Zero-Gravity Skills Section */}
      <section id="hero" className="relative h-screen min-h-[650px] w-full flex items-center justify-center z-10">
        {/* Zero Gravity Arena in background */}
        <SkillsArena />

        {/* Profile Card Container (acts as physics barrier in Matter.js via id="hero-card") */}
        <div className="container mx-auto px-6 flex flex-col items-center justify-center relative z-20 pointer-events-none">
          <motion.div 
            id="hero-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="glass-card max-w-xl p-8 md:p-10 rounded-[32px] text-center shadow-2xl relative border border-white/[0.08] backdrop-blur-xl bg-black/40 pointer-events-auto flex flex-col items-center"
          >
            {/* Header Badge */}
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Available for Opportunities
            </div>

            {/* Massive Bold Header */}
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-white uppercase">
              Sathya Senthilkumar
            </h1>

            {/* Dynamic Job Title Typing Effect */}
            <div className="mb-6 flex items-center justify-center gap-2">
              <Code2 className="w-5 h-5 text-cyan-400" />
              <TypingTitle />
            </div>

            {/* Summary */}
            <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8 max-w-md">
              Computer Science Engineering graduate passionate about building responsive, user-friendly frontend interfaces and integrating database-driven fullstack architectures.
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full">
              <MagneticButton>
                <a 
                  href="#contact"
                  className="px-6 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-sm tracking-wide shadow-glowCyan hover:shadow-glowCyanStrong transition-all duration-300 block text-center min-w-[140px]"
                >
                  Hire Me
                </a>
              </MagneticButton>

              <MagneticButton>
                <a 
                  href="#projects"
                  className="px-6 py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-sm tracking-wide transition-all duration-300 block text-center min-w-[140px]"
                >
                  View Work
                </a>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Scroll Down Indicator */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
            className="absolute bottom-6 flex flex-col items-center gap-1 text-gray-500 text-xs font-mono tracking-widest uppercase pointer-events-none"
          >
            <span>Scroll</span>
            <ArrowDown className="w-4 h-4 text-cyan-500" />
          </motion.div>
        </div>
      </section>

      {/* 4. Experience Section */}
      <section id="experience" className="py-24 relative z-10 bg-gradient-to-b from-[#030303] to-[#050505]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-mono text-xs uppercase tracking-widest text-purple-400 font-bold block mb-2">My Journey</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">Work Experience</h2>
            <div className="w-12 h-[2px] bg-purple-500 mx-auto mt-4"></div>
          </div>

          <ExperienceTimeline />
        </div>
      </section>

      {/* 5. Projects Section */}
      <section id="projects" className="py-24 relative z-10 bg-[#050505]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-400 font-bold block mb-2">Featured Work</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">Key Projects</h2>
            <div className="w-12 h-[2px] bg-cyan-500 mx-auto mt-4"></div>
          </div>

          <ProjectCards />
        </div>
      </section>

      {/* 6. Education Section */}
      <section id="education" className="py-24 relative z-10 bg-gradient-to-b from-[#050505] to-[#030303]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-400 font-bold block mb-2">Academic Background</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">Education</h2>
            <div className="w-12 h-[2px] bg-indigo-500 mx-auto mt-4"></div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-8 md:p-10 rounded-3xl border border-white/5 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-white/5">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                  Bachelor of Engineering
                </h3>
                <span className="text-indigo-400 font-mono text-sm">
                  Computer Science and Engineering
                </span>
              </div>
              <div className="text-right">
                <span className="block text-sm font-mono text-gray-400">Graduation Date</span>
                <span className="text-gray-200 font-bold font-mono">August 2026</span>
              </div>
            </div>

            <div className="space-y-4 text-gray-300">
              <p className="text-sm md:text-base">
                <strong className="text-white">Institution:</strong> Chendhuran College of Engineering and Technology, Pudukkottai.
              </p>
              <p className="text-sm md:text-base">
                <strong className="text-white">Affiliation:</strong> Anna University, Chennai.
              </p>
              <p className="text-sm md:text-base leading-relaxed">
                Acquired foundational training in Object-Oriented Programming (Java), Relational Database Management Systems (SQL), Web Technologies (HTML, CSS, JavaScript, React.js), Data Structures, and Software Development workflows.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 7. Contact Section */}
      <section id="contact" className="py-24 relative z-10 bg-[#030303]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-mono text-xs uppercase tracking-widest text-purple-400 font-bold block mb-2">Get In Touch</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">Contact Info</h2>
            <div className="w-12 h-[2px] bg-purple-500 mx-auto mt-4"></div>
          </div>

          <ContactSection />
        </div>
      </section>

      {/* 8. Sleek Tech Footer */}
      <footer className="border-t border-white/5 py-12 relative z-10 bg-black/40">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <span className="font-mono text-sm font-bold text-white tracking-widest uppercase">Sathya Senthilkumar</span>
            <p className="text-xs text-gray-500 mt-1.5 font-mono">© 2026 Sathya. All rights reserved.</p>
          </div>

          <div className="flex gap-6 text-xs font-mono text-gray-400">
            <a href="#hero" className="hover:text-cyan-400 transition-colors">TOP</a>
            <a href="#experience" className="hover:text-cyan-400 transition-colors">EXPERIENCE</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">PROJECTS</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">CONTACT</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
