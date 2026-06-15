"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Globe, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Schedule() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "workflows",
    notes: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => {
      setFormSubmitted(true);
    }, 800);
  };

  const timeSlots = ["09:00 AM", "10:30 AM", "01:00 PM", "03:30 PM"];

  return (
    <section id="contact" className="bg-bg-sage py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-glow-emerald text-sm font-bold tracking-widest uppercase bg-white/60 border border-text-charcoal/5 px-4 py-1.5 rounded-full inline-block mb-4 shadow-sm">
              GET IN TOUCH
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-slate tracking-tight mb-4"
          >
            Ready to Transform Your Business? <br />Let's Talk.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-text-charcoal/70 text-base"
          >
            Schedule a 30-minute scoping call with our AI engineers to map out your automation roadmap.
          </motion.p>
        </div>

        {/* Form and Widget Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-text-charcoal/10 shadow-xl rounded-3xl overflow-hidden">
          
          {/* Left: Lead Capture Form (5 Columns) */}
          <div className="lg:col-span-5 p-8 sm:p-10 border-b lg:border-b-0 lg:border-r border-text-charcoal/5 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-text-slate mb-2">Scoping Inquiry</h3>
              <p className="text-text-charcoal/60 text-sm mb-6">
                Tell us briefly what workflows you're looking to automate.
              </p>

              {!formSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-slate mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-bg-light border border-text-charcoal/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-glow-emerald focus:ring-1 focus:ring-glow-emerald transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-slate mb-1">
                      Work Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. john@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-bg-light border border-text-charcoal/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-glow-emerald focus:ring-1 focus:ring-glow-emerald transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-slate mb-1">
                      Primary Interest
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full bg-bg-light border border-text-charcoal/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-glow-emerald focus:ring-1 focus:ring-glow-emerald transition"
                    >
                      <option value="workflows">AI Workflows & Integration</option>
                      <option value="chatbots">Intelligent Customer Chatbots</option>
                      <option value="calling">AI Voice Agents & Calling</option>
                      <option value="custom">Custom AI Infrastructure</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-text-slate mb-1">
                      Brief Notes
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Describe what manual process you want automated..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full bg-bg-light border border-text-charcoal/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-glow-emerald focus:ring-1 focus:ring-glow-emerald transition resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary-dark text-white font-bold py-3.5 rounded-xl hover:bg-glow-emerald hover:text-primary-dark transition-all duration-300 text-sm flex items-center justify-center space-x-2 shadow cursor-pointer"
                  >
                    <span>Submit Scoping Request</span>
                    <ArrowRight size={14} />
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-glow-mint/10 border border-glow-emerald/20 p-6 rounded-2xl text-center space-y-4 my-8"
                >
                  <CheckCircle2 size={40} className="text-glow-emerald mx-auto" />
                  <div>
                    <h4 className="text-lg font-bold text-text-slate">Inquiry Received!</h4>
                    <p className="text-sm text-text-charcoal/80 mt-1">
                      Thanks, {formData.name}. Now choose a time slot on the right to sync immediately with our team.
                    </p>
                  </div>
                </motion.div>
              )}
            </div>

            <div className="text-[10px] text-text-charcoal/40 font-mono mt-8 leading-relaxed">
              * By submitting this form you consent to receive direct scoping details. We never sell or spam your business contacts.
            </div>
          </div>

          {/* Right: Mock Scheduling Widget (7 Columns) */}
          <div className="lg:col-span-7 bg-bg-light/60 p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-text-slate flex items-center gap-2">
                    <Calendar className="text-glow-emerald" size={22} />
                    <span>Scoping Session</span>
                  </h3>
                  <p className="text-text-charcoal/60 text-sm mt-0.5">30 mins // Technical Scoping & Design</p>
                </div>
                
                <div className="flex items-center space-x-1 text-xs text-text-charcoal/60 bg-white border border-text-charcoal/5 px-3 py-1.5 rounded-full shadow-sm w-fit font-semibold">
                  <Globe size={12} className="text-glow-emerald" />
                  <span>UTC +05:00 (Asia/Karachi)</span>
                </div>
              </div>

              {/* Mock Calendar Visual Grid */}
              <div className="bg-white border border-text-charcoal/5 rounded-2xl p-5 shadow-sm mb-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-bold text-text-slate">June 2026</span>
                  <div className="flex space-x-1">
                    <button className="p-1 hover:bg-bg-alabaster rounded border border-text-charcoal/5 text-text-charcoal" disabled>&lt;</button>
                    <button className="p-1 hover:bg-bg-alabaster rounded border border-text-charcoal/5 text-text-charcoal" disabled>&gt;</button>
                  </div>
                </div>
                
                {/* Week Days */}
                <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-text-charcoal/40 mb-2">
                  <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
                </div>

                {/* Days Grid */}
                <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold">
                  <span className="text-text-charcoal/20 py-1">1</span>
                  <span className="text-text-charcoal/20 py-1">2</span>
                  <span className="text-text-charcoal/20 py-1">3</span>
                  <span className="text-text-charcoal/20 py-1">4</span>
                  <span className="text-text-charcoal/20 py-1">5</span>
                  <span className="text-text-charcoal/20 py-1">6</span>
                  <span className="text-text-charcoal/20 py-1">7</span>
                  <span className="text-text-charcoal/20 py-1">8</span>
                  <span className="text-text-charcoal/20 py-1">9</span>
                  <span className="text-text-charcoal/20 py-1">10</span>
                  <span className="text-text-charcoal/20 py-1">11</span>
                  <span className="text-text-charcoal/20 py-1">12</span>
                  <span className="text-text-charcoal/20 py-1">13</span>
                  <span className="text-text-charcoal/20 py-1">14</span>
                  {/* Highlighted active day */}
                  <span className="bg-glow-mint text-primary-dark font-extrabold rounded-lg py-1 shadow-md shadow-glow-emerald/10 cursor-pointer">15</span>
                  <span className="hover:bg-bg-alabaster rounded-lg py-1 cursor-pointer">16</span>
                  <span className="hover:bg-bg-alabaster rounded-lg py-1 cursor-pointer">17</span>
                  <span className="hover:bg-bg-alabaster rounded-lg py-1 cursor-pointer">18</span>
                  <span className="hover:bg-bg-alabaster rounded-lg py-1 cursor-pointer">19</span>
                  <span className="hover:bg-bg-alabaster rounded-lg py-1 cursor-pointer">20</span>
                  <span className="text-text-charcoal/20 py-1">21</span>
                  <span className="hover:bg-bg-alabaster rounded-lg py-1 cursor-pointer">22</span>
                  <span className="hover:bg-bg-alabaster rounded-lg py-1 cursor-pointer">23</span>
                  <span className="hover:bg-bg-alabaster rounded-lg py-1 cursor-pointer">24</span>
                  <span className="hover:bg-bg-alabaster rounded-lg py-1 cursor-pointer">25</span>
                  <span className="hover:bg-bg-alabaster rounded-lg py-1 cursor-pointer">26</span>
                  <span className="hover:bg-bg-alabaster rounded-lg py-1 cursor-pointer">27</span>
                  <span className="text-text-charcoal/20 py-1">28</span>
                  <span className="hover:bg-bg-alabaster rounded-lg py-1 cursor-pointer">29</span>
                  <span className="hover:bg-bg-alabaster rounded-lg py-1 cursor-pointer">30</span>
                  <span className="text-text-charcoal/20 py-1">1</span>
                  <span className="text-text-charcoal/20 py-1">2</span>
                  <span className="text-text-charcoal/20 py-1">3</span>
                  <span className="text-text-charcoal/20 py-1">4</span>
                  <span className="text-text-charcoal/20 py-1">5</span>
                </div>
              </div>

              {/* Time slots */}
              <div className="flex flex-wrap gap-2.5 mb-8">
                {timeSlots.map((time, idx) => (
                  <div
                    key={time}
                    className={`px-4 py-2 border rounded-xl text-xs font-semibold font-mono flex items-center space-x-1.5 transition-all duration-300 ${
                      idx === 1
                        ? "border-glow-emerald bg-glow-mint/10 text-text-slate"
                        : "border-text-charcoal/10 bg-white text-text-charcoal/70"
                    }`}
                  >
                    <Clock size={12} className="text-glow-emerald" />
                    <span>{time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Calendly Redirection CTA */}
            <div className="pt-4 mt-auto">
              <a
                href="https://calendly.com/hyperbridgeai/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-glow-mint to-glow-emerald text-primary-dark font-extrabold py-4 rounded-2xl shadow-lg shadow-glow-emerald/15 hover:shadow-glow-mint/30 transition-all duration-300 flex items-center justify-center space-x-3 text-base group cursor-pointer"
              >
                <span>Confirm Booking on Calendly</span>
                <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
              </a>
              <p className="text-center text-[11px] text-text-charcoal/40 mt-3 font-semibold">
                Redirects to secure scheduling widget (https://calendly.com/hyperbridgeai/30min)
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
