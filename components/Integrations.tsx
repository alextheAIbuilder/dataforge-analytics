"use client";

import { motion } from "framer-motion";

const integrations = [
  // Data Warehouses
  { name: "Snowflake", category: "Warehouse", color: "#29B5E8" },
  { name: "BigQuery", category: "Warehouse", color: "#4285F4" },
  { name: "Redshift", category: "Warehouse", color: "#FF9900" },
  { name: "Databricks", category: "Warehouse", color: "#FF3621" },
  // CRM
  { name: "Salesforce", category: "CRM", color: "#00A1E0" },
  { name: "HubSpot", category: "CRM", color: "#FF7A59" },
  { name: "Pipedrive", category: "CRM", color: "#24292E" },
  // Marketing
  { name: "Segment", category: "CDP", color: "#52BD94" },
  { name: "Amplitude", category: "Analytics", color: "#0066FF" },
  { name: "Mixpanel", category: "Analytics", color: "#7856FF" },
  { name: "GA4", category: "Analytics", color: "#F9AB00" },
  // Finance
  { name: "Stripe", category: "Payments", color: "#635BFF" },
  { name: "Braintree", category: "Payments", color: "#1B3A4B" },
  { name: "QuickBooks", category: "Finance", color: "#2CA01C" },
  // DBs
  { name: "PostgreSQL", category: "Database", color: "#336791" },
  { name: "MySQL", category: "Database", color: "#00618A" },
  { name: "MongoDB", category: "Database", color: "#47A248" },
  // Cloud
  { name: "AWS S3", category: "Storage", color: "#FF9900" },
  { name: "GCS", category: "Storage", color: "#4285F4" },
  { name: "Azure", category: "Cloud", color: "#0089D6" },
  // Comms
  { name: "Slack", category: "Alerts", color: "#4A154B" },
  { name: "PagerDuty", category: "Alerts", color: "#06AC38" },
  // ETL
  { name: "Fivetran", category: "ETL", color: "#0073E6" },
  { name: "dbt", category: "Transform", color: "#FF694B" },
];

export default function Integrations() {
  return (
    <section id="integrations" className="py-24 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 border border-zinc-700 text-zinc-400 text-xs font-mono px-4 py-1.5 rounded-full mb-4">
            50+ Native Integrations
          </div>
          <h2 className="font-grotesk text-4xl lg:text-5xl font-bold text-white mb-4">
            Connects to Your Entire{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Data Stack
            </span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            One-click connectors to all major data sources. No code required. Be up and running in minutes.
          </p>
        </motion.div>

        {/* Integration grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 mb-10">
          {integrations.map((integration, idx) => (
            <motion.div
              key={integration.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="group bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-xl p-3 flex flex-col items-center gap-1.5 transition-all cursor-pointer"
            >
              {/* Logo placeholder with colored initial */}
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold font-mono flex-shrink-0"
                style={{ backgroundColor: integration.color + "30", border: `1px solid ${integration.color}40` }}
              >
                <span style={{ color: integration.color }}>{integration.name.slice(0, 2).toUpperCase()}</span>
              </div>
              <span className="text-zinc-400 text-xs text-center leading-tight group-hover:text-zinc-200 transition-colors">
                {integration.name}
              </span>
            </motion.div>
          ))}

          {/* +26 more */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.8 }}
            className="bg-gradient-to-br from-violet-600/20 to-cyan-500/20 border border-violet-500/30 rounded-xl p-3 flex flex-col items-center gap-1.5 cursor-pointer hover:border-violet-400/50 transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white text-xs font-bold font-mono">
              +26
            </div>
            <span className="text-violet-400 text-xs text-center">More</span>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <span className="text-zinc-400 text-sm">Don&apos;t see your tool?</span>
          <a
            href="#demo"
            className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold flex items-center gap-1.5 transition-colors"
          >
            Request an integration
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
