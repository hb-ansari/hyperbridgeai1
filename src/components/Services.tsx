"use client";

import { motion } from "framer-motion";
import { Cpu, Bot, Phone, HelpCircle, Layers, MessageSquare, Zap, ArrowRight, Share2, Server } from "lucide-react";

export default function Services() {
  return (
    <section id="services" className="bg-bg-light relative pt-24 pb-28 px-6">
      
      {/* Visual Angled Divider from Dark Hero to Light Section */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-primary-dark clip-angle z-10 pointer-events-none">
        <svg
          viewBox="0 0 1440 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute bottom-0 w-full h-16 text-bg-light fill-current"
          preserveAspectRatio="none"
        >
          <path d="M0 64L1440 0V64H0Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-20">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-glow-emerald text-sm font-bold tracking-widest uppercase bg-glow-mint/10 border border-glow-emerald/10 px-4 py-1.5 rounded-full inline-block mb-4">
              SERVICES & CAPABILITIES
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-slate tracking-tight mb-6"
          >
            How We Transform Your Operations
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-text-charcoal/70 text-lg"
          >
            We deploy advanced AI agents and custom-built workflow models that save hundreds of hours of manual work, ensuring your agency scales effortlessly.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Card 1: AI-Powered Workflows (Large Card - 7 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-7 bg-white rounded-2xl p-8 border border-text-charcoal/5 shadow-md flex flex-col justify-between overflow-hidden group hover:shadow-xl transition-all duration-300 relative"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-glow-mint/10 flex items-center justify-center text-glow-emerald mb-6 group-hover:scale-110 transition-transform duration-300">
                <Cpu size={24} />
              </div>
              <h3 className="text-2xl font-bold text-text-slate mb-3">AI-Powered Workflows</h3>
              <p className="text-text-charcoal/70 text-base leading-relaxed mb-6 max-w-md">
                Automate your internal operations, sync files across applications, generate scheduled analytics, and coordinate team task pipelines autonomously.
              </p>
            </div>

            {/* Embedded Visual: Workflow Pipeline Diagram */}
            <div className="bg-bg-alabaster border border-text-charcoal/5 rounded-xl p-4 mt-4 relative overflow-hidden">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[11px] font-bold text-text-slate/40 tracking-wider font-mono">FLOW: LEAD_ONBOARDING</span>
                <span className="text-[10px] text-glow-emerald font-semibold bg-glow-mint/10 px-2 py-0.5 rounded-full">Active</span>
              </div>
              <div className="flex flex-col space-y-3">
                <div className="flex items-center space-x-3 bg-white p-2.5 rounded-lg border border-text-charcoal/5">
                  <div className="w-6 h-6 rounded-md bg-purple-500/10 flex items-center justify-center text-purple-600 text-xs font-bold">1</div>
                  <span className="text-xs font-semibold text-text-slate">Receive Email Lead Inquiry</span>
                  <span className="text-[9px] text-text-charcoal/40 ml-auto">Triggered</span>
                </div>
                <div className="flex items-center space-x-3 bg-white p-2.5 rounded-lg border border-text-charcoal/5">
                  <div className="w-6 h-6 rounded-md bg-glow-emerald/10 flex items-center justify-center text-glow-emerald text-xs font-bold">2</div>
                  <span className="text-xs font-semibold text-text-slate">AI Context Extraction & Scoring</span>
                  <span className="text-[10px] font-semibold text-glow-emerald bg-glow-mint/10 px-1.5 py-0.5 rounded ml-auto">94% Fit</span>
                </div>
                <div className="flex items-center space-x-3 bg-white p-2.5 rounded-lg border border-text-charcoal/5">
                  <div className="w-6 h-6 rounded-md bg-blue-500/10 flex items-center justify-center text-blue-600 text-xs font-bold">3</div>
                  <span className="text-xs font-semibold text-text-slate">Schedule Call & Send Slack Alert</span>
                  <span className="text-[9px] text-text-charcoal/40 ml-auto">Sent</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Intelligent Chatbots (Medium Card - 5 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-5 bg-white rounded-2xl p-8 border border-text-charcoal/5 shadow-md flex flex-col justify-between overflow-hidden group hover:shadow-xl transition-all duration-300"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-glow-mint/10 flex items-center justify-center text-glow-emerald mb-6 group-hover:scale-110 transition-transform duration-300">
                <Bot size={24} />
              </div>
              <h3 className="text-2xl font-bold text-text-slate mb-3">Intelligent Chatbots</h3>
              <p className="text-text-charcoal/70 text-base leading-relaxed mb-6">
                Interact with clients 24/7. Handle support requests, answer technical FAQs, and pre-qualify inbound sales leads on autopilot.
              </p>
            </div>

            {/* Embedded Visual: Chat Bubble Simulator */}
            <div className="bg-bg-alabaster border border-text-charcoal/5 rounded-xl p-4 space-y-3">
              <div className="flex items-start space-x-2.5">
                <div className="w-6 h-6 rounded-full bg-text-slate flex items-center justify-center text-white text-[9px] font-bold">U</div>
                <div className="bg-white p-2.5 rounded-r-xl rounded-bl-xl border border-text-charcoal/5 shadow-sm max-w-[80%]">
                  <p className="text-[10px] text-text-charcoal leading-tight">Can your API integrate with HubSpot CRM?</p>
                </div>
              </div>
              <div className="flex items-start space-x-2.5 justify-end">
                <div className="bg-gradient-to-r from-glow-mint/15 to-glow-emerald/15 p-2.5 rounded-l-xl rounded-br-xl border border-glow-emerald/15 shadow-sm max-w-[80%]">
                  <p className="text-[10px] text-text-slate leading-tight font-medium">Yes! Our bots setup direct webhooks to HubSpot, mapping customer attributes in &lt;1s.</p>
                </div>
                <div className="w-6 h-6 rounded-full bg-glow-emerald flex items-center justify-center text-primary-dark text-[9px] font-bold">AI</div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: AI Calling Agents (Medium Card - 5 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 bg-white rounded-2xl p-8 border border-text-charcoal/5 shadow-md flex flex-col justify-between overflow-hidden group hover:shadow-xl transition-all duration-300"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-glow-mint/10 flex items-center justify-center text-glow-emerald mb-6 group-hover:scale-110 transition-transform duration-300">
                <Phone size={24} />
              </div>
              <h3 className="text-2xl font-bold text-text-slate mb-3">AI Calling Agents</h3>
              <p className="text-text-charcoal/70 text-base leading-relaxed mb-6">
                Automated calling systems with ultra-low latency voice responses. Conduct outbound follow-ups or route inbound inquiries flawlessly.
              </p>
            </div>

            {/* Embedded Visual: Caller Waveform Display */}
            <div className="bg-bg-alabaster border border-text-charcoal/5 rounded-xl p-4 flex flex-col justify-between">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-bold text-text-slate flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
                  <span>Voice Call #418</span>
                </span>
                <span className="text-[10px] text-text-charcoal/50">02:14</span>
              </div>
              <div className="flex items-center justify-center space-x-1.5 py-2.5">
                <span className="w-1 h-3 bg-glow-emerald/30 rounded-full"></span>
                <span className="w-1 h-5 bg-glow-emerald/50 rounded-full"></span>
                <span className="w-1 h-8 bg-glow-emerald/80 rounded-full animate-pulse"></span>
                <span className="w-1 h-12 bg-glow-emerald rounded-full"></span>
                <span className="w-1 h-6 bg-glow-emerald/80 rounded-full animate-pulse"></span>
                <span className="w-1 h-4 bg-glow-emerald/50 rounded-full"></span>
                <span className="w-1 h-7 bg-glow-emerald/80 rounded-full"></span>
                <span className="w-1 h-3 bg-glow-emerald/30 rounded-full"></span>
              </div>
              <div className="text-center text-[10px] font-mono text-text-slate/60 mt-2">
                Latency: <span className="text-glow-emerald font-bold">142ms</span> // Sentiment: <span className="text-glow-emerald font-bold">Positive</span>
              </div>
            </div>
          </motion.div>

          {/* Card 4: Custom Business Solutions (Large Card - 7 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-7 bg-white rounded-2xl p-8 border border-text-charcoal/5 shadow-md flex flex-col justify-between overflow-hidden group hover:shadow-xl transition-all duration-300"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-glow-mint/10 flex items-center justify-center text-glow-emerald mb-6 group-hover:scale-110 transition-transform duration-300">
                <Layers size={24} />
              </div>
              <h3 className="text-2xl font-bold text-text-slate mb-3">Custom Business Solutions</h3>
              <p className="text-text-charcoal/70 text-base leading-relaxed mb-6 max-w-md">
                Get a custom AI architecture tailored specifically to your company. We build API endpoints, integrate with your proprietary databases, and design secure LLM systems.
              </p>
            </div>

            {/* Embedded Visual: Node Connector Graph */}
            <div className="bg-bg-alabaster border border-text-charcoal/5 rounded-xl p-4 flex justify-between items-center">
              <div className="flex items-center space-x-2 bg-white px-3 py-2 rounded-lg border border-text-charcoal/5">
                <Server size={14} className="text-text-slate" />
                <span className="text-[10px] font-bold text-text-slate">User Data</span>
              </div>
              
              <div className="flex-1 flex items-center justify-center px-2">
                <div className="h-0.5 bg-glow-emerald/30 w-full relative flex items-center justify-center">
                  <Share2 size={12} className="text-glow-emerald absolute" />
                </div>
              </div>

              <div className="flex items-center space-x-2 bg-gradient-to-r from-primary-dark to-primary-dark/90 px-3 py-2 rounded-lg border border-white/5 text-white">
                <Zap size={14} className="text-glow-mint" />
                <span className="text-[10px] font-bold font-mono">Hyperbridge API</span>
              </div>

              <div className="flex-1 flex items-center justify-center px-2">
                <div className="h-0.5 bg-glow-emerald/30 w-full relative flex items-center justify-center">
                  <Share2 size={12} className="text-glow-emerald absolute" />
                </div>
              </div>

              <div className="flex items-center space-x-2 bg-white px-3 py-2 rounded-lg border border-text-charcoal/5">
                <Bot size={14} className="text-text-slate" />
                <span className="text-[10px] font-bold text-text-slate">LLM Agent</span>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
