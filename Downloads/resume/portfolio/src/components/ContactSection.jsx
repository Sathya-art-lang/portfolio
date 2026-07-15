import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, Send } from 'lucide-react';
import MagneticButton from './MagneticButton';

const LinkedinIcon = (props) => (
  <svg 
    viewBox="0 0 24 24" 
    width="24" 
    height="24" 
    stroke="currentColor" 
    strokeWidth="2" 
    fill="none" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export default function ContactSection() {
  const [copiedText, setCopiedText] = useState("");

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(""), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 relative">
      {/* Background glow behind Contact info */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none"></div>
      
      <div className="glass-card rounded-3xl p-8 md:p-12 border border-white/5 relative z-10 flex flex-col md:flex-row items-stretch justify-between gap-12">
        {/* Left Side Info */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl md:text-3xl font-extrabold mb-4 text-white tracking-tight">
              Let's Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Amazing</span> Together
            </h3>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-8">
              I am open to frontend, backend, or fullstack software engineering roles. Let's get in touch!
            </p>
          </div>

          <div className="space-y-4">
            {/* Email Contact Item */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-black/30 border border-white/5 group hover:border-cyan-500/20 transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-cyan-950/30 text-cyan-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-mono tracking-widest text-gray-500">Email</span>
                  <a href="mailto:senthilsathya982@gmail.com" className="text-sm md:text-base font-medium text-gray-200 hover:text-cyan-400 transition-colors">
                    senthilsathya982@gmail.com
                  </a>
                </div>
              </div>
              <button 
                onClick={() => handleCopy("senthilsathya982@gmail.com", "email")}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                title="Copy Email"
              >
                {copiedText === "email" ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Contact Item */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-black/30 border border-white/5 group hover:border-purple-500/20 transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-purple-950/30 text-purple-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-mono tracking-widest text-gray-500">Phone</span>
                  <a href="tel:+916383837079" className="text-sm md:text-base font-medium text-gray-200 hover:text-purple-400 transition-colors">
                    +91 6383837079
                  </a>
                </div>
              </div>
              <button 
                onClick={() => handleCopy("+916383837079", "phone")}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                title="Copy Phone Number"
              >
                {copiedText === "phone" ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Location Contact Item */}
            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-black/30 border border-white/5">
              <div className="p-2 rounded-xl bg-gray-900/60 text-gray-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[10px] uppercase font-mono tracking-widest text-gray-500">Location</span>
                <span className="text-sm md:text-base font-medium text-gray-200">
                  Chennai, Tamil Nadu, India
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side Call to Action */}
        <div className="flex-1 flex flex-col justify-center items-center gap-8 border-t md:border-t-0 md:border-l border-white/5 pt-8 md:pt-0 md:pl-12">
          <div className="text-center">
            <span className="block text-[10px] uppercase font-mono tracking-widest text-gray-500 mb-2">Connect on social</span>
            <a 
              href="https://www.linkedin.com/in/sathya-senthilkumar-110916339" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-blue-600/10 hover:bg-blue-600/20 border border-blue-500/20 hover:border-blue-400/40 text-blue-400 hover:text-blue-300 font-medium transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.05)] hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] hover:scale-[1.02] cursor-pointer"
            >
              <LinkedinIcon className="w-5 h-5" />
              LinkedIn Profile
            </a>
          </div>

          <div className="w-full flex flex-col items-center">
            <span className="block text-[10px] uppercase font-mono tracking-widest text-gray-500 mb-4">Send a quick message</span>
            <MagneticButton className="w-full sm:w-auto">
              <a
                href="mailto:senthilsathya982@gmail.com?subject=Inquiry from Portfolio"
                className="flex items-center justify-center gap-3 px-8 py-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold text-base shadow-[0_0_25px_rgba(6,182,212,0.25)] hover:shadow-[0_0_35px_rgba(6,182,212,0.45)] transition-all duration-300 cursor-pointer"
              >
                <Send className="w-5 h-5" />
                Get in Touch
              </a>
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  );
}
