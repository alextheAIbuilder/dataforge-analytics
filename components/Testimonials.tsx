"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Priya Nair",
    role: "VP of Data, Vertex Inc",
    avatar: "PN",
    text: "DataForge replaced Looker, Amplitude, and a custom Airflow pipeline for us. One platform, one price, massively better visibility. Our analysts spend time on strategy now, not building dashboards.",
    metric: "3 tools replaced",
    color: "#7C3AED",
  },
  {
    name: "James Harlow",
    role: "CTO, NordTech",
    avatar: "JH",
    text: "We were flying blind on which marketing channels were actually driving revenue. DataForge's attribution modeling showed us we were burning $200K/yr on a channel with 0.2x ROI. Paid for itself in week one.",
    metric: "$200K saved",
    color: "#06B6D4",
  },
  {
    name: "Sofia Reyes",
    role: "Head of Analytics, Crestline",
    avatar: "SR",
    text: "The anomaly detection is genuinely impressive. It caught a subtle billing bug that was costing us $40K/month before any human noticed. We've recovered $480K in the first year just from that one alert.",
    metric: "$480K recovered",
    color: "#7C3AED",
  },
  {
    name: "Amir Farsi",
    role: "Data Engineering Lead, Axion Labs",
    avatar: "AF",
    text: "The SQL notebook environment is top-tier. Git-backed, shareable, with scheduled execution. We deprecated our in-house analytics infra after the first month — saved 3 FTE of maintenance work.",
    metric: "3 FTEs freed",
    color: "#06B6D4",
  },
  {
    name: "Rachel Kim",
    role: "CMO, Prismatic",
    avatar: "RK",
    text: "For the first time, our marketing, product, and finance teams share one source of truth. Board meetings went from argument-fests about whose numbers are right to actual strategy discussions. Night and day.",
    metric: "1 source of truth",
    color: "#7C3AED",
  },
  {
    name: "David Chen",
    role: "CEO, Meridian SaaS",
    avatar: "DC",
    text: "DataForge's growth plan is insanely good value. We went from quarterly reviews with lagging indicators to daily real-time insight. Our NRR improved 14 points in six months directly tied to churn signals DataForge surfaced.",
    metric: "+14pts NRR",
    color: "#06B6D4",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 mb-3">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className="w-4 h-4 fill-amber-400" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 border border-zinc-700 text-zinc-400 text-xs font-mono px-4 py-1.5 rounded-full mb-4">
            Customer Stories
          </div>
          <h2 className="font-grotesk text-4xl lg:text-5xl font-bold text-white mb-4">
            Real Teams, Real{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Revenue Impact
            </span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            Don&apos;t take our word for it. Here&apos;s what our customers actually achieved.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-2xl p-6 transition-all duration-300 overflow-hidden"
            >
              {/* Subtle glow on hover */}
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ backgroundColor: t.color + "20" }}
              />

              <Stars />

              <p className="text-zinc-300 text-sm leading-relaxed mb-5">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold font-mono flex-shrink-0"
                    style={{ backgroundColor: t.color + "30", border: `1px solid ${t.color}50` }}
                  >
                    <span style={{ color: t.color }}>{t.avatar}</span>
                  </div>
                  <div>
                    <div className="font-grotesk font-semibold text-white text-sm">{t.name}</div>
                    <div className="font-mono text-zinc-500 text-xs">{t.role}</div>
                  </div>
                </div>

                <div
                  className="font-mono text-xs font-bold px-3 py-1.5 rounded-full border"
                  style={{ color: t.color, backgroundColor: t.color + "15", borderColor: t.color + "30" }}
                >
                  {t.metric}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* G2 / review badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          {[
            { platform: "G2", rating: "4.8/5", reviews: "612 reviews" },
            { platform: "Capterra", rating: "4.9/5", reviews: "284 reviews" },
            { platform: "Product Hunt", rating: "#1", reviews: "Tool of the Day" },
          ].map((badge) => (
            <div
              key={badge.platform}
              className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-xl px-5 py-3"
            >
              <div className="font-grotesk font-bold text-zinc-300 text-sm">{badge.platform}</div>
              <div className="w-px h-4 bg-zinc-700" />
              <div>
                <div className="font-grotesk font-bold text-white text-sm">{badge.rating}</div>
                <div className="font-mono text-zinc-500 text-xs">{badge.reviews}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
