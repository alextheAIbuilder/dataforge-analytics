"use client";

import { motion } from "framer-motion";

const logos = [
  { name: "Acme Corp", abbr: "AC", color: "#6366F1" },
  { name: "Vertex Inc", abbr: "VI", color: "#EC4899" },
  { name: "NordTech", abbr: "NT", color: "#14B8A6" },
  { name: "Crestline", abbr: "CL", color: "#F59E0B" },
  { name: "Prismatic", abbr: "PR", color: "#8B5CF6" },
  { name: "Axion Labs", abbr: "AL", color: "#06B6D4" },
  { name: "Meridian", abbr: "ME", color: "#10B981" },
  { name: "Helix AI", abbr: "HA", color: "#F97316" },
  { name: "OrbisData", abbr: "OD", color: "#EF4444" },
  { name: "Solara Inc", abbr: "SI", color: "#3B82F6" },
  { name: "Quantum Co", abbr: "QC", color: "#A855F7" },
  { name: "ZenithSoft", abbr: "ZS", color: "#22C55E" },
];

const stats = [
  { value: "2,400+", label: "Companies worldwide" },
  { value: "$8.2B", label: "Revenue analyzed" },
  { value: "140+", label: "Countries" },
  { value: "99.9%", label: "Uptime SLA" },
];

export default function EnterpriseLogos() {
  return (
    <section className="py-20 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-mono text-zinc-500 text-sm mb-8 uppercase tracking-widest">
            Trusted by 2,400+ companies — from Series A startups to Fortune 500
          </p>

          {/* Logo strip */}
          <div className="flex flex-wrap justify-center gap-4 mb-14">
            {logos.map((logo, idx) => (
              <motion.div
                key={logo.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="group flex items-center gap-2.5 bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-xl px-5 py-3 transition-all cursor-default"
              >
                <div
                  className="w-7 h-7 rounded-md flex items-center justify-center text-white text-xs font-bold font-mono flex-shrink-0"
                  style={{ backgroundColor: logo.color + "25", border: `1px solid ${logo.color}40` }}
                >
                  <span style={{ color: logo.color }}>{logo.abbr}</span>
                </div>
                <span className="font-grotesk font-medium text-zinc-400 group-hover:text-zinc-200 text-sm transition-colors">
                  {logo.name}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="font-grotesk font-bold text-4xl text-white mb-1">
                  {stat.value}
                </div>
                <div className="font-mono text-zinc-500 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Compliance badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {["SOC 2 Type II", "GDPR Compliant", "HIPAA Ready", "ISO 27001", "CCPA"].map((badge) => (
            <div
              key={badge}
              className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 rounded-full px-4 py-1.5"
            >
              <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="font-mono text-zinc-400 text-xs">{badge}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
