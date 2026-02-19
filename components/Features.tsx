"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "Real-Time Streaming Analytics",
    description:
      "Process millions of events per second with sub-second latency. Our streaming engine catches anomalies and opportunities the moment they happen.",
    badge: "Core Engine",
    size: "large",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    accent: "violet",
    visual: (
      <div className="mt-4 space-y-1.5">
        {[92, 67, 85, 43, 78, 95, 61].map((w, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="flex-1 bg-zinc-800 rounded-full h-1.5">
              <motion.div
                className="h-1.5 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                initial={{ width: 0 }}
                whileInView={{ width: `${w}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }}
              />
            </div>
            <span className="font-mono text-zinc-500 text-xs w-8">{w}%</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "AI Anomaly Detection",
    description:
      "ML models trained on your historical data surface outliers and revenue leaks before they hit the P&L.",
    badge: "AI-Powered",
    size: "medium",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    accent: "cyan",
    visual: (
      <div className="mt-4 bg-zinc-900 rounded-xl p-3 font-mono text-xs space-y-1.5">
        <div className="text-zinc-500">{"// anomaly_detector.py"}</div>
        <div><span className="text-violet-400">alert</span><span className="text-zinc-400">(</span><span className="text-cyan-400">&quot;Revenue drop -23%&quot;</span><span className="text-zinc-400">)</span></div>
        <div><span className="text-violet-400">alert</span><span className="text-zinc-400">(</span><span className="text-cyan-400">&quot;CAC spike +41%&quot;</span><span className="text-zinc-400">)</span></div>
        <div className="flex items-center gap-1.5 text-emerald-400">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          <span>3 issues flagged</span>
        </div>
      </div>
    ),
  },
  {
    title: "Custom Dashboards",
    description:
      "Drag-and-drop dashboard builder with 50+ chart types. Share with stakeholders in one click — no BI tool required.",
    badge: "No-Code",
    size: "medium",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
      </svg>
    ),
    accent: "violet",
    visual: null,
  },
  {
    title: "SQL & Python Notebooks",
    description:
      "Write queries in SQL or Python directly in the browser. Version control, share, schedule — all in one workspace.",
    badge: "Developer-First",
    size: "small",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    accent: "cyan",
    visual: null,
  },
  {
    title: "Automated Reports",
    description:
      "Schedule weekly, monthly, or trigger-based reports delivered to Slack, email, or any webhook.",
    badge: "Automation",
    size: "small",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    accent: "violet",
    visual: null,
  },
  {
    title: "Enterprise-Grade Security",
    description:
      "SOC 2 Type II certified. RBAC, SSO, audit logs, and data encryption at rest and in transit.",
    badge: "SOC 2 Certified",
    size: "large",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    accent: "cyan",
    visual: (
      <div className="mt-4 grid grid-cols-2 gap-2">
        {["SOC 2 Type II", "GDPR", "HIPAA Ready", "ISO 27001"].map((cert) => (
          <div key={cert} className="flex items-center gap-1.5 bg-zinc-900 rounded-lg px-3 py-2">
            <svg className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            <span className="font-mono text-zinc-300 text-xs">{cert}</span>
          </div>
        ))}
      </div>
    ),
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 border border-zinc-700 text-zinc-400 text-xs font-mono px-4 py-1.5 rounded-full mb-4">
            Platform Features
          </div>
          <h2 className="font-grotesk text-4xl lg:text-5xl font-bold text-white mb-4">
            Everything Your Data Team{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Actually Needs
            </span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            A unified analytics platform that replaces five different tools and actually gets used.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-auto">
          {features.map((f, idx) => {
            const isLarge = f.size === "large";
            const isMedium = f.size === "medium";

            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`group relative rounded-2xl border border-zinc-800 bg-zinc-900 p-6 overflow-hidden hover:border-zinc-600 transition-all duration-300 ${
                  isLarge ? "lg:col-span-2" : ""
                }`}
              >
                {/* Accent glow */}
                <div
                  className={`absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                    f.accent === "violet" ? "bg-violet-600/15" : "bg-cyan-500/15"
                  }`}
                />

                {/* Badge */}
                <div
                  className={`inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full mb-4 border ${
                    f.accent === "violet"
                      ? "bg-violet-600/10 border-violet-500/20 text-violet-400"
                      : "bg-cyan-500/10 border-cyan-500/20 text-cyan-400"
                  }`}
                >
                  {f.badge}
                </div>

                {/* Icon + Title */}
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className={`p-2 rounded-lg ${
                      f.accent === "violet"
                        ? "bg-violet-600/20 text-violet-400"
                        : "bg-cyan-500/20 text-cyan-400"
                    }`}
                  >
                    {f.icon}
                  </div>
                  <h3 className="font-grotesk font-bold text-white text-lg leading-tight">
                    {f.title}
                  </h3>
                </div>

                <p className="text-zinc-400 text-sm leading-relaxed">{f.description}</p>

                {f.visual}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
