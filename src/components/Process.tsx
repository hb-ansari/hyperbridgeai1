"use client";

import { motion } from "framer-motion";
import { Search, PenTool, CheckCircle, TrendingUp } from "lucide-react";

export default function Process() {
  const steps = [
    {
      num: "01",
      title: "Audit & Scope",
      description: "We review your internal bottlenecks, manual worksheets, and call logs to find high-ROI processes suited for AI optimization.",
      icon: <Search className="w-6 h-6 text-glow-emerald" />,
    },
    {
      num: "02",
      title: "Architecture Draft",
      description: "Our engineers design custom API pipelines, conversational system prompts, and integrations with your active CRMs.",
      icon: <PenTool className="w-6 h-6 text-glow-emerald" />,
    },
    {
      num: "03",
      title: "Test & Deploy",
      description: "We deploy sandboxed agents to stress-test latencies, verify API payloads, and refine language models before going live.",
      icon: <CheckCircle className="w-6 h-6 text-glow-emerald" />,
    },
    {
      num: "04",
      title: "Autonomous Scaling",
      description: "Your pipelines launch. Our central dashboard monitors performance metrics, making micro-adjustments in real-time.",
      icon: <TrendingUp className="w-6 h-6 text-glow-emerald" />,
    },
  ];

  return (
    <section id="process" className="bg-bg-light/40 py-24 px-6 border-t border-text-charcoal/5 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-glow-emerald text-sm font-bold tracking-widest uppercase bg-glow-mint/10 border border-glow-emerald/10 px-4 py-1.5 rounded-full inline-block mb-4">
              OUR PLAYBOOK
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-slate tracking-tight mb-6"
          >
            A Seamless 4-Step Integration
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-text-charcoal/70 text-lg"
          >
            From your first discovery call to custom model fine-tuning, here is how we bring automated excellence to your organization.
          </motion.p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          
          {/* Connecting Line (Desktop) */}
          <div className="absolute top-[52px] left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-glow-mint/30 via-glow-emerald/40 to-glow-mint/30 hidden md:block z-0"></div>

          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-6 border border-text-charcoal/5 shadow-sm hover:shadow-md transition-all duration-300 relative z-10 flex flex-col justify-between"
            >
              <div>
                {/* Step Circle */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-full bg-bg-alabaster border border-text-charcoal/5 flex items-center justify-center font-bold text-text-slate text-sm font-mono shadow-sm">
                    {step.num}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-glow-mint/5 border border-glow-emerald/5 flex items-center justify-center shadow-inner">
                    {step.icon}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-text-slate mb-3">{step.title}</h3>
                <p className="text-text-charcoal/70 text-sm leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
