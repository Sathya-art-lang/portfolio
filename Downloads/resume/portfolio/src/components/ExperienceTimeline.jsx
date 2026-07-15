import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const EXPERIENCE = [
  {
    role: "Fullstack Development Intern",
    company: "Visval Career Solution",
    duration: "Mar 2025 - Sep 2025",
    location: "Karaikudi, TN",
    description: "Assisted in developing responsive web applications using HTML, CSS, JavaScript, React.js, Node.js, and MySQL. Worked on frontend layouts, backend integration, database queries, and debugging to deliver functional web applications.",
    color: "purple",
    glow: "rgba(168, 85, 247, 0.4)"
  },
  {
    role: "Frontend Development Intern",
    company: "South Grapes Solution",
    duration: "May 2024 - May 2024",
    location: "Karaikudi, TN",
    description: "Developed responsive and user-friendly web interfaces using HTML, CSS, JavaScript, and React.js. Collaborated with the team to build reusable UI components, improve user experience, and ensure cross-browser compatibility.",
    color: "cyan",
    glow: "rgba(6, 182, 212, 0.4)"
  }
];

export default function ExperienceTimeline() {
  return (
    <div className="relative max-w-4xl mx-auto px-4 py-8">
      {/* Central Axis Line */}
      <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-500 via-purple-500 to-transparent opacity-30"></div>

      <div className="space-y-12">
        {EXPERIENCE.map((exp, index) => {
          const isEven = index % 2 === 0;
          return (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`flex flex-col md:flex-row items-start ${
                isEven ? 'md:flex-row-reverse' : ''
              } relative`}
            >
              {/* Timeline Center Node */}
              <div 
                className={`absolute left-8 md:left-1/2 -translate-x-[15px] w-[30px] h-[30px] rounded-full border-2 bg-[#050505] flex items-center justify-center z-10`}
                style={{ 
                  borderColor: exp.color === 'cyan' ? '#06b6d4' : '#a855f7',
                  boxShadow: `0 0 10px ${exp.glow}`
                }}
              >
                <Briefcase className={`w-3.5 h-3.5 ${exp.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'}`} />
              </div>

              {/* Card Container */}
              <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-8">
                <div 
                  className={`glass-card p-6 md:p-8 rounded-2xl border transition-all duration-300 hover:scale-[1.01]`}
                  style={{
                    borderColor: exp.color === 'cyan' ? 'rgba(6, 182, 212, 0.15)' : 'rgba(168, 85, 247, 0.15)',
                    boxShadow: `inset 0 0 15px rgba(255,255,255,0.01)`
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs uppercase tracking-widest font-mono font-bold text-gray-500">
                      {exp.company}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-gray-400 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-gray-500" />
                      {exp.duration}
                    </div>
                  </div>

                  <h3 className={`text-xl md:text-2xl font-bold mb-3 ${
                    exp.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'
                  }`}>
                    {exp.role}
                  </h3>

                  <div className="flex items-center gap-1.5 text-sm text-gray-400 mb-4">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span>{exp.location}</span>
                  </div>

                  <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                    {exp.description}
                  </p>
                </div>
              </div>

              {/* Spacing for layout alignment */}
              <div className="hidden md:block w-1/2"></div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
