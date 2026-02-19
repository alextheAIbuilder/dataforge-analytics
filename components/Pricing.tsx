"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Starter",
    price: { monthly: 299, annual: 249 },
    description: "For small teams just getting started with data analytics.",
    highlight: null,
    features: [
      "Up to 5 data sources",
      "1M events / month",
      "3 users included",
      "Pre-built dashboards",
      "SQL query editor",
      "Email reports",
      "5GB data storage",
      "Community support",
    ],
    notIncluded: [
      "AI anomaly detection",
      "Custom ML models",
      "SSO / SAML",
      "SLA guarantee",
    ],
    cta: "Start Free Trial",
    accentColor: "zinc",
  },
  {
    name: "Growth",
    price: { monthly: 899, annual: 749 },
    description: "For scaling companies that need real-time insights and automation.",
    highlight: "MOST POPULAR",
    features: [
      "Up to 25 data sources",
      "50M events / month",
      "15 users included",
      "Custom dashboards",
      "Python notebooks",
      "AI anomaly detection",
      "Automated alerts",
      "100GB data storage",
      "Slack & webhook delivery",
      "Priority email support",
    ],
    notIncluded: [
      "Custom ML models",
      "Dedicated infrastructure",
    ],
    cta: "Start Free Trial",
    accentColor: "violet",
  },
  {
    name: "Enterprise",
    price: { monthly: null, annual: null },
    description: "For organizations that need scale, security, and custom SLAs.",
    highlight: null,
    features: [
      "Unlimited data sources",
      "Unlimited events",
      "Unlimited users",
      "Custom ML models",
      "Dedicated infrastructure",
      "SSO / SAML / SCIM",
      "SOC 2 audit logs",
      "Custom data retention",
      "99.99% uptime SLA",
      "24/7 dedicated support",
      "Onboarding & training",
    ],
    notIncluded: [],
    cta: "Contact Sales",
    accentColor: "cyan",
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 border border-zinc-700 text-zinc-400 text-xs font-mono px-4 py-1.5 rounded-full mb-4">
            Simple Pricing
          </div>
          <h2 className="font-grotesk text-4xl lg:text-5xl font-bold text-white mb-4">
            Pay for What You{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Actually Use
            </span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto mb-8">
            No surprise bills. No data caps that ruin you at scale. Cancel anytime.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-xl p-1">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                !annual ? "bg-zinc-700 text-white" : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                annual ? "bg-zinc-700 text-white" : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              Annual
              <span className="bg-emerald-500/20 text-emerald-400 text-xs px-2 py-0.5 rounded-full font-mono">
                Save 17%
              </span>
            </button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative rounded-2xl flex flex-col ${
                plan.highlight
                  ? "border border-violet-500/60 bg-gradient-to-b from-violet-600/10 to-zinc-900 shadow-xl shadow-violet-900/20"
                  : "border border-zinc-800 bg-zinc-900"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-xs font-bold font-mono px-4 py-1.5 rounded-full">
                    {plan.highlight}
                  </span>
                </div>
              )}

              <div className="p-7 flex flex-col flex-1">
                <h3 className="font-grotesk font-bold text-white text-xl mb-1">{plan.name}</h3>
                <p className="text-zinc-400 text-sm mb-6">{plan.description}</p>

                <div className="mb-6">
                  {plan.price.monthly ? (
                    <>
                      <div className="flex items-end gap-1">
                        <span className="font-grotesk font-bold text-5xl text-white">
                          ${annual ? plan.price.annual : plan.price.monthly}
                        </span>
                        <span className="text-zinc-500 text-sm mb-2">/mo</span>
                      </div>
                      <div className="font-mono text-zinc-500 text-xs mt-1">
                        {annual ? "billed annually" : "billed monthly"}
                      </div>
                    </>
                  ) : (
                    <div className="font-grotesk font-bold text-4xl text-white">Custom</div>
                  )}
                </div>

                <a
                  href="#demo"
                  className={`block w-full text-center font-grotesk font-semibold py-3 rounded-xl transition-all mb-7 ${
                    plan.highlight
                      ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:opacity-90 shadow-lg shadow-violet-900/30"
                      : plan.accentColor === "cyan"
                      ? "border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10"
                      : "bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
                  }`}
                >
                  {plan.cta}
                </a>

                <div className="space-y-2.5 flex-1">
                  {plan.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5">
                      <svg className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-zinc-300 text-sm">{feat}</span>
                    </div>
                  ))}
                  {plan.notIncluded.map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 opacity-35">
                      <svg className="w-4 h-4 text-zinc-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span className="text-zinc-500 text-sm">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center text-zinc-600 text-sm mt-8 font-mono"
        >
          All plans include a 14-day free trial. No credit card required.
        </motion.p>
      </div>
    </section>
  );
}
