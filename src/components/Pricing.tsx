"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");

  const plans = [
    {
      name: "Starter",
      description: "Introduce basic AI chatbot support and simple webhook automations.",
      price: billingPeriod === "monthly" ? 499 : 399,
      features: [
        "1 Custom AI Chatbot",
        "Basic Zapier Integrations",
        "500 chatbot conversations/mo",
        "Email support response in 24h",
        "Access to templates library",
      ],
      cta: "Get Started",
      popular: false,
    },
    {
      name: "Pro",
      description: "Scale your business operations with voice calling and full CRM workflows.",
      price: billingPeriod === "monthly" ? 999 : 799,
      features: [
        "3 Custom AI Chatbots",
        "1 Autonomous AI Calling Agent",
        "20 hours/mo of call outbound credits",
        "Full CRM and custom API syncs",
        "Priority Slack support",
        "5,000 chatbot conversations/mo",
      ],
      cta: "Book Onboarding",
      popular: true,
    },
    {
      name: "Enterprise",
      description: "Custom-trained LLM models and unlimited workflows for large enterprises.",
      price: billingPeriod === "monthly" ? 2499 : 1999,
      features: [
        "Unlimited Chatbots & Calling Agents",
        "Dedicated Account Engineer",
        "Custom LLM fine-tuning on local docs",
        "Guaranteed 99.9% uptime SLA",
        "Custom APIs and secure webhook infrastructure",
        "Unlimited chatbot conversations",
      ],
      cta: "Contact Enterprise",
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="bg-bg-alabaster py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-glow-emerald text-sm font-bold tracking-widest uppercase bg-glow-mint/10 border border-glow-emerald/10 px-4 py-1.5 rounded-full inline-block mb-4">
              PRICING & PLANS
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-slate tracking-tight mb-6"
          >
            Flexible Plans For Everyone
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-text-charcoal/70 text-lg mb-8"
          >
            Select the tier that matches your automation goals. Upgrade or downgrade as your operation scales.
          </motion.p>

          {/* Toggle Pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="inline-flex items-center bg-white border border-text-charcoal/10 p-1.5 rounded-full shadow-inner"
          >
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 relative ${
                billingPeriod === "monthly"
                  ? "text-white bg-primary-dark shadow-sm"
                  : "text-text-charcoal/60 hover:text-text-slate"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod("yearly")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 relative flex items-center space-x-1.5 ${
                billingPeriod === "yearly"
                  ? "text-white bg-primary-dark shadow-sm"
                  : "text-text-charcoal/60 hover:text-text-slate"
              }`}
            >
              <span>Yearly</span>
              <span className="bg-glow-mint/20 text-glow-emerald border border-glow-emerald/10 text-[10px] px-2 py-0.5 rounded-full font-bold">
                -20%
              </span>
            </button>
          </motion.div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`bg-white rounded-3xl p-8 border flex flex-col justify-between transition-all duration-300 relative ${
                plan.popular
                  ? "border-glow-mint shadow-xl shadow-glow-emerald/5 md:-translate-y-4 md:scale-[1.03] z-10"
                  : "border-text-charcoal/5 shadow-md hover:shadow-lg"
              }`}
            >
              {/* Glow Accent for popular choice */}
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-glow-mint to-glow-emerald text-primary-dark font-bold text-xs px-4 py-1 rounded-full uppercase tracking-wider shadow">
                  Most Popular
                </div>
              )}

              <div>
                <h3 className="text-2xl font-bold text-text-slate mb-2">{plan.name}</h3>
                <p className="text-text-charcoal/60 text-sm leading-snug mb-6">{plan.description}</p>
                
                {/* Price */}
                <div className="flex items-baseline mb-8">
                  <span className="text-4xl font-extrabold text-text-slate font-mono">${plan.price}</span>
                  <span className="text-text-charcoal/50 text-sm font-medium ml-2">/ month</span>
                </div>

                <hr className="border-text-charcoal/5 mb-8" />

                {/* Features List */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start space-x-3 text-text-charcoal text-sm leading-relaxed">
                      <span className="w-5 h-5 rounded-full bg-glow-mint/10 flex items-center justify-center text-glow-emerald shrink-0 mt-0.5">
                        <Check size={12} className="stroke-[3]" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`w-full py-4 rounded-xl text-center font-bold transition-all duration-300 cursor-pointer ${
                  plan.popular
                    ? "bg-gradient-to-r from-glow-mint to-glow-emerald text-primary-dark shadow-md hover:shadow-lg hover:shadow-glow-emerald/20 hover:scale-[1.01]"
                    : "bg-bg-alabaster text-text-slate border border-text-charcoal/5 hover:bg-text-slate hover:text-white"
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
