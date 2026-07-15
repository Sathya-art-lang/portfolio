import React from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, ArrowUpRight, Database, Terminal, Server, ShieldCheck } from 'lucide-react';

const PROJECTS = [
  {
    title: "Student Management System",
    description: "A secure web portal designed to manage student records dynamically. Features responsive dashboard panels, user authorization routines, full CRUD capabilities, input validation, and local storage state persistence.",
    tech: ["React.js", "TypeScript", "HTML5", "CSS3", "JavaScript", "LocalStorage"],
    type: "Web Application",
    icon: Database,
    color: "cyan",
    borderClass: "border-cyan-500/10 hover:border-cyan-400/40",
    shadowClass: "hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]",
    gradient: "from-cyan-500/10 via-transparent to-transparent"
  },
  {
    title: "Basic Banking System",
    description: "A robust console-based banking application built with Java. Adheres strictly to Object-Oriented Programming (OOP) principles, featuring transactional logic for balance adjustments, deposits, withdrawals, and structured CLI menu navigation.",
    tech: ["Java", "OOP Principles", "Console UI", "Input Validation"],
    type: "Console Application",
    icon: Terminal,
    color: "purple",
    borderClass: "border-purple-500/10 hover:border-purple-400/40",
    shadowClass: "hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]",
    gradient: "from-purple-500/10 via-transparent to-transparent"
  }
];

export default function ProjectCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto px-4">
      {PROJECTS.map((project, index) => {
        const IconComponent = project.icon;
        return (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className={`glass-card rounded-3xl overflow-hidden border transition-all duration-500 relative group flex flex-col justify-between ${project.borderClass} ${project.shadowClass}`}
          >
            {/* Background Glow Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-40 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none`}></div>

            {/* Content Top */}
            <div className="p-6 md:p-8 relative z-10">
              <div className="flex justify-between items-start mb-6">
                <div className={`p-4 rounded-2xl bg-black/40 border border-white/5 text-gray-300 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className={`w-6 h-6 ${project.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'}`} />
                </div>
                <div className="flex items-center gap-1 bg-white/5 backdrop-blur-md px-3 py-1 rounded-full border border-white/5 text-xs text-gray-400 font-mono">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {project.type}
                </div>
              </div>

              <h3 className="text-xl md:text-2xl font-bold mb-3 text-white group-hover:text-glow-cyan transition-all duration-300">
                {project.title}
              </h3>
              
              <p className="text-gray-400 leading-relaxed text-sm md:text-base mb-6">
                {project.description}
              </p>
            </div>

            {/* Footer / Tech Tags */}
            <div className="px-6 pb-6 md:px-8 md:pb-8 relative z-10">
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-3 py-1 rounded-md bg-white/[0.03] border border-white/5 text-gray-300 hover:bg-white/[0.07] transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
