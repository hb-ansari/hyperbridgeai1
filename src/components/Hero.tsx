"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bot, Cpu, PhoneCall, CheckCircle, TrendingUp, Users, Activity, Play } from "lucide-react";

export default function Hero() {
  const handleScrollToContact = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="aurora-container min-h-screen pt-28 pb-20 px-6 flex flex-col items-center justify-center">
      {/* Aurora Glow Effects */}
      <div className="aurora-glow-1"></div>
      <div className="aurora-glow-2"></div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
        {/* Left Copy Column */}
        <div className="lg:col-span-6 text-left flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-glow-mint/10 border border-glow-mint/20 px-4 py-1.5 rounded-full mb-6 w-fit backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-glow-mint animate-pulse"></span>
            <span className="text-glow-mint text-xs font-semibold tracking-widest uppercase">
              NEW GEN AI AUTOMATION PARTNER
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6"
          >
            Automate Smarter, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-glow-mint to-glow-emerald">
              Grow Faster.
            </span>{" "}
            With AI.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/70 text-lg leading-relaxed mb-8 max-w-xl"
          >
            Hyperbridge.ai provides AI-powered business solutions, intelligent workflows, custom chatbots, and autonomous calling agents to scale your operations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={handleScrollToContact}
              className="bg-gradient-to-r from-glow-mint to-glow-emerald text-primary-dark font-bold px-8 py-4 rounded-full shadow-lg shadow-glow-emerald/20 hover:shadow-glow-mint/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center space-x-2 text-base cursor-pointer"
            >
              <span>Book A Free Call</span>
              <ArrowRight size={18} />
            </button>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="glass-panel text-white hover:bg-white/5 font-semibold px-8 py-4 rounded-full border border-white/10 hover:border-white/20 transition-all duration-300 flex items-center justify-center space-x-2 text-base"
            >
              <span>Explore Services</span>
            </a>
          </motion.div>
        </div>

        {/* Right Dashboard Visual Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-6 w-full relative"
        >
          {/* Main Dashboard Frame */}
          <div className="w-full glass-panel rounded-2xl overflow-hidden shadow-2xl border border-white/10 relative">
            
            {/* Top Chrome Bar */}
            <div className="bg-primary-dark/60 px-4 py-3 border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center space-x-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
              </div>
              <div className="text-white/40 text-xs font-mono font-medium tracking-wider">
                HYPERBRIDGE.SYSTEMS // PLATFORM_v2.6
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-glow-mint animate-ping"></span>
                <span className="text-[10px] font-bold text-glow-mint font-mono tracking-widest uppercase">
                  LIVE
                </span>
              </div>
            </div>

            {/* Dashboard Inner Layout */}
            <div className="grid grid-cols-12 h-[340px] md:h-[400px]">
              
              {/* Sidebar */}
              <div className="col-span-3 bg-primary-dark/40 border-r border-white/10 p-3 hidden md:flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="text-[9px] font-bold text-white/30 tracking-widest uppercase mb-1">
                    Workspaces
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center space-x-2 bg-white/5 px-2 py-1.5 rounded-md border border-white/5 text-glow-mint">
                      <Bot size={14} />
                      <span className="text-[11px] font-medium text-white">Chatbots</span>
                    </div>
                    <div className="flex items-center space-x-2 text-white/50 hover:text-white px-2 py-1.5 rounded-md transition-colors">
                      <PhoneCall size={14} />
                      <span className="text-[11px] font-medium">Voice API</span>
                    </div>
                    <div className="flex items-center space-x-2 text-white/50 hover:text-white px-2 py-1.5 rounded-md transition-colors">
                      <Cpu size={14} />
                      <span className="text-[11px] font-medium">Flows</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                  <div className="text-[10px] text-white/40 font-medium">Credits</div>
                  <div className="text-[13px] font-bold text-white font-mono mt-0.5">84,210 <span className="text-[8px] text-glow-mint">99%</span></div>
                </div>
              </div>

              {/* Main Content Area */}
              <div className="col-span-12 md:col-span-9 p-4 bg-primary-dark/20 overflow-y-auto space-y-4">
                
                {/* Metrics Cards */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex flex-col justify-between">
                    <div className="flex justify-between items-center text-white/40">
                      <span className="text-[11px] font-medium">Chatbot Leads</span>
                      <TrendingUp size={14} className="text-glow-mint" />
                    </div>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-xl font-bold text-white font-mono">1,492</span>
                      <span className="text-[10px] font-bold text-glow-mint bg-glow-mint/10 px-1.5 py-0.5 rounded">
                        +24.8%
                      </span>
                    </div>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex flex-col justify-between">
                    <div className="flex justify-between items-center text-white/40">
                      <span className="text-[11px] font-medium">Agent Call Hours</span>
                      <Activity size={14} className="text-glow-mint" />
                    </div>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-xl font-bold text-white font-mono">342.5h</span>
                      <span className="text-[10px] font-bold text-glow-mint bg-glow-mint/10 px-1.5 py-0.5 rounded">
                        +18.2%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Automation Log Visual */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[11px] font-semibold text-white/80 tracking-wide">
                      Active Automation Logs
                    </span>
                    <span className="text-[10px] text-white/40 flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-glow-mint inline-block"></span>
                      <span>Real-time</span>
                    </span>
                  </div>

                  <div className="space-y-2 font-mono text-[10px] text-white/60">
                    <div className="flex justify-between items-center bg-white/3 p-1.5 rounded border border-white/5">
                      <div className="flex items-center space-x-2">
                        <CheckCircle size={10} className="text-glow-mint" />
                        <span className="text-white font-medium">Chatbot Alpha</span>
                      </div>
                      <span className="text-white/45">Qualified lead: "Alice Brown"</span>
                      <span className="text-glow-mint">2s ago</span>
                    </div>

                    <div className="flex justify-between items-center bg-white/3 p-1.5 rounded border border-white/5">
                      <div className="flex items-center space-x-2">
                        <div className="w-2.5 h-2.5 rounded-full border-2 border-t-glow-mint border-white/10 animate-spin"></div>
                        <span className="text-white font-medium">Voice Agent #3</span>
                      </div>
                      <span className="text-white/45">Inbound Call (Routing logic API)</span>
                      <span className="text-white/30">Active</span>
                    </div>

                    <div className="flex justify-between items-center bg-white/3 p-1.5 rounded border border-white/5">
                      <div className="flex items-center space-x-2">
                        <CheckCircle size={10} className="text-glow-mint" />
                        <span className="text-white font-medium">Integrations</span>
                      </div>
                      <span className="text-white/45">Zapier: Sync leads to Hubspot</span>
                      <span className="text-glow-mint">15m ago</span>
                    </div>
                  </div>
                </div>

                {/* Workflow graph mini mockup */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                  <div className="text-[11px] font-semibold text-white/80 tracking-wide mb-2.5">
                    Lead Router Pipeline
                  </div>
                  <div className="flex items-center justify-between px-2 py-1">
                    <div className="bg-glow-mint/15 border border-glow-mint/30 px-2.5 py-1.5 rounded-lg text-center">
                      <div className="text-[9px] text-glow-mint font-bold uppercase tracking-wider">Trigger</div>
                      <div className="text-[10px] text-white font-semibold">Web Form</div>
                    </div>
                    <div className="w-4 h-0.5 bg-white/20 relative">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 border-t border-r border-white/40 transform rotate-45"></div>
                    </div>
                    <div className="bg-white/5 border border-white/10 px-2.5 py-1.5 rounded-lg text-center">
                      <div className="text-[9px] text-white/40 font-bold uppercase tracking-wider">AI Filter</div>
                      <div className="text-[10px] text-white font-semibold">GPT-4o Agent</div>
                    </div>
                    <div className="w-4 h-0.5 bg-white/20 relative">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 border-t border-r border-white/40 transform rotate-45"></div>
                    </div>
                    <div className="bg-white/5 border border-white/10 px-2.5 py-1.5 rounded-lg text-center">
                      <div className="text-[9px] text-white/40 font-bold uppercase tracking-wider">Action</div>
                      <div className="text-[10px] text-white font-semibold">SMS Call-out</div>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* Mini overlay card for extra premium look */}
          <div className="absolute -bottom-6 -left-6 glass-panel rounded-xl p-4 border border-white/15 shadow-xl hidden md:flex items-center space-x-3 max-w-[200px] z-20">
            <div className="w-10 h-10 rounded-lg bg-glow-mint/10 flex items-center justify-center text-glow-mint">
              <Users size={20} />
            </div>
            <div>
              <div className="text-[10px] text-white/40 font-medium">Active Clients</div>
              <div className="text-base font-bold text-white leading-tight">180+ Global</div>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
