"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const companySize = [
  "1–10 employees",
  "11–50 employees",
  "51–200 employees",
  "201–500 employees",
  "500+ employees",
];

const useCases = [
  "Revenue analytics",
  "Marketing attribution",
  "Product analytics",
  "Financial reporting",
  "Customer 360",
  "Data infrastructure",
];

export default function DemoForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    size: "",
    useCase: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const update = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  if (submitted) {
    return (
      <section id="demo" className="py-24 bg-zinc-900 border-t border-zinc-800">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-16 h-16 bg-gradient-to-br from-violet-600 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="font-grotesk text-3xl font-bold text-white mb-3">You&apos;re on the list!</h3>
            <p className="text-zinc-400 text-lg">
              A DataForge solutions engineer will reach out within 1 business day to schedule your
              personalized demo. Check your inbox at{" "}
              <span className="text-violet-400 font-mono">{form.email || "your email"}</span>.
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="demo" className="py-24 bg-zinc-900 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 border border-zinc-700 text-zinc-400 text-xs font-mono px-4 py-1.5 rounded-full mb-6">
              Live Demo
            </div>
            <h2 className="font-grotesk text-4xl lg:text-5xl font-bold text-white mb-6">
              See DataForge{" "}
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Live
              </span>
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-8">
              Get a personalized 30-minute demo tailored to your industry, stack, and use case.
              Our solutions engineers will show you exactly what DataForge looks like with your data.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { icon: "⚡", text: "Live walkthrough with your data sources" },
                { icon: "🎯", text: "Custom dashboard built for your team's KPIs" },
                { icon: "🔗", text: "Integration audit — connect everything in 30 min" },
                { icon: "💰", text: "Personalized ROI analysis for your org" },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-3">
                  <span className="text-xl leading-6">{item.icon}</span>
                  <span className="text-zinc-300 text-sm leading-6">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Social proof mini */}
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-full bg-violet-600/30 border border-violet-500/30 flex items-center justify-center font-mono text-xs font-bold text-violet-400">
                  PK
                </div>
                <div>
                  <div className="font-grotesk font-semibold text-white text-sm">Priya Kumar</div>
                  <div className="font-mono text-zinc-500 text-xs">Data Lead @ Axion Labs</div>
                </div>
              </div>
              <p className="text-zinc-400 text-sm italic">
                &ldquo;The demo alone was worth it. They had our Snowflake connected and a live dashboard
                built in under 20 minutes. We signed the next day.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8 space-y-5"
            >
              <h3 className="font-grotesk font-bold text-white text-xl mb-2">
                Book Your Live Demo
              </h3>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 text-sm mb-1.5">First &amp; Last Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Jane Smith"
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-violet-500 rounded-xl px-4 py-3 text-white text-sm placeholder-zinc-600 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 text-sm mb-1.5">Work Email *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={update("email")}
                    placeholder="jane@company.com"
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-violet-500 rounded-xl px-4 py-3 text-white text-sm placeholder-zinc-600 outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 text-sm mb-1.5">Company *</label>
                  <input
                    type="text"
                    required
                    value={form.company}
                    onChange={update("company")}
                    placeholder="Acme Corp"
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-violet-500 rounded-xl px-4 py-3 text-white text-sm placeholder-zinc-600 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 text-sm mb-1.5">Company Size *</label>
                  <select
                    required
                    value={form.size}
                    onChange={update("size")}
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-violet-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors appearance-none cursor-pointer"
                  >
                    <option value="" disabled className="text-zinc-600">Select size</option>
                    {companySize.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 text-sm mb-1.5">Primary Use Case</label>
                <select
                  value={form.useCase}
                  onChange={update("useCase")}
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-violet-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors appearance-none cursor-pointer"
                >
                  <option value="">Select use case (optional)</option>
                  {useCases.map((u) => (
                    <option key={u} value={u}>{u}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-zinc-400 text-sm mb-1.5">Anything specific to cover?</label>
                <textarea
                  value={form.message}
                  onChange={update("message")}
                  rows={3}
                  placeholder="e.g. We use Snowflake + Salesforce and need attribution modeling..."
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-violet-500 rounded-xl px-4 py-3 text-white text-sm placeholder-zinc-600 outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-grotesk font-bold py-4 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-lg shadow-violet-900/30"
              >
                Book My Free Demo
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>

              <p className="text-zinc-600 text-xs text-center font-mono">
                No spam. No sales pressure. Just a 30-min walkthrough.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
