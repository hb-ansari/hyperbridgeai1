"use client";

import { Linkedin, Twitter, Github, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = 2026;

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-primary-dark text-white border-t border-white/5 py-12 px-6 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Branding Column */}
        <div className="flex flex-col items-center md:items-start space-y-3">
          <a href="#" className="text-2xl font-bold tracking-tight text-white">
            Hypergen<span className="text-glow-mint">.ai</span>
          </a>
          <p className="text-xs text-white/50 text-center md:text-left max-w-xs leading-relaxed">
            Building autonomous workflow systems and intelligent caller operations for next-generation agencies.
          </p>
        </div>

        {/* Links Navigation */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
          <a href="#services" onClick={(e) => handleScrollTo(e, "#services")} className="text-sm text-white/60 hover:text-glow-mint transition-colors duration-200">
            Services
          </a>
          <a href="#process" onClick={(e) => handleScrollTo(e, "#process")} className="text-sm text-white/60 hover:text-glow-mint transition-colors duration-200">
            Process
          </a>
          <a href="#pricing" onClick={(e) => handleScrollTo(e, "#pricing")} className="text-sm text-white/60 hover:text-glow-mint transition-colors duration-200">
            Pricing
          </a>
          <a href="#contact" onClick={(e) => handleScrollTo(e, "#contact")} className="text-sm text-white/60 hover:text-glow-mint transition-colors duration-200">
            Contact
          </a>
        </div>

        {/* Social Links & Copyright */}
        <div className="flex flex-col items-center md:items-end space-y-4">
          <div className="flex space-x-4">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-glow-mint hover:text-primary-dark transition-all duration-300 text-white/70"
            >
              <Twitter size={16} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-glow-mint hover:text-primary-dark transition-all duration-300 text-white/70"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-glow-mint hover:text-primary-dark transition-all duration-300 text-white/70"
            >
              <Github size={16} />
            </a>
          </div>
          <div className="text-[11px] text-white/40 flex items-center space-x-1">
            <span>&copy; {currentYear} Hypergen.ai. All rights reserved. Built with</span>
            <Heart size={10} className="text-red-500 fill-red-500 animate-pulse" />
            <span>in 2026.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
