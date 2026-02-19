"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";

export default function ROICalculator() {
  const [revenue, setRevenue] = useState(5000000);
  const [analysts, setAnalysts] = useState(3);
  const [hoursPerWeek, setHoursPerWeek] = useState(20);

  const results = useMemo(() => {
    const analystCostPerHour = 75;
    const weeksPerYear = 52;
    const hoursPerYear = analysts * hoursPerWeek * weeksPerYear;
    const timeCostSaved = hoursPerYear * analystCostPerHour * 0.6; // 60% time saving

    const revenueLeakRecovery = revenue * 0.035; // avg 3.5% revenue uncovered
    const dataDecisionLift = revenue * 0.08 * 0.25; // 25% of 8% growth lift

    const totalROI = timeCostSaved + revenueLeakRecovery + dataDecisionLift;
    const dataforgeAnnualCost = 10788; // Growth plan annual
    const netROI = totalROI - dataforgeAnnualCost;
    const roiMultiple = Math.round(netROI / dataforgeAnnualCost);

    return {
      timeCostSaved: Math.round(timeCostSaved),
      revenueLeakRecovery: Math.round(revenueLeakRecovery),
      dataDecisionLift: Math.round(dataDecisionLift),
      totalROI: Math.round(totalROI),
      netROI: Math.round(netROI),
      roiMultiple,
    };
  }, [revenue, analysts, hoursPerWeek]);

  const fmt = (n: number) =>
    n >= 1000000
      ? `$${(n / 1000000).toFixed(1)}M`
      : n >= 1000
      ? `$${Math.round(n / 1000)}K`
      : `$${n}`;

  return (
    <section id="roi" className="py-24 bg-zinc-900 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 border border-zinc-700 text-zinc-400 text-xs font-mono px-4 py-1.5 rounded-full mb-4">
            ROI Calculator
          </div>
          <h2 className="font-grotesk text-4xl lg:text-5xl font-bold text-white mb-4">
            Calculate Your{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Return
            </span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            See exactly what DataForge is worth to your organization in year one.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Inputs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8 space-y-8"
          >
            <h3 className="font-grotesk font-bold text-white text-xl">Your Numbers</h3>

            {/* Annual Revenue */}
            <div>
              <div className="flex justify-between mb-3">
                <label className="text-zinc-300 text-sm font-medium">Annual Revenue</label>
                <span className="font-mono text-violet-400 text-sm font-bold">{fmt(revenue)}</span>
              </div>
              <input
                type="range"
                min={500000}
                max={50000000}
                step={500000}
                value={revenue}
                onChange={(e) => setRevenue(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-full appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none
                  [&::-webkit-slider-thumb]:w-5
                  [&::-webkit-slider-thumb]:h-5
                  [&::-webkit-slider-thumb]:rounded-full
                  [&::-webkit-slider-thumb]:bg-violet-500
                  [&::-webkit-slider-thumb]:cursor-pointer
                  [&::-webkit-slider-thumb]:shadow-lg"
              />
              <div className="flex justify-between font-mono text-zinc-600 text-xs mt-1">
                <span>$500K</span><span>$50M</span>
              </div>
            </div>

            {/* Analysts */}
            <div>
              <div className="flex justify-between mb-3">
                <label className="text-zinc-300 text-sm font-medium">Data Analysts / Engineers</label>
                <span className="font-mono text-cyan-400 text-sm font-bold">{analysts} people</span>
              </div>
              <input
                type="range"
                min={1}
                max={20}
                step={1}
                value={analysts}
                onChange={(e) => setAnalysts(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-full appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none
                  [&::-webkit-slider-thumb]:w-5
                  [&::-webkit-slider-thumb]:h-5
                  [&::-webkit-slider-thumb]:rounded-full
                  [&::-webkit-slider-thumb]:bg-cyan-500
                  [&::-webkit-slider-thumb]:cursor-pointer"
              />
              <div className="flex justify-between font-mono text-zinc-600 text-xs mt-1">
                <span>1</span><span>20</span>
              </div>
            </div>

            {/* Hours per week */}
            <div>
              <div className="flex justify-between mb-3">
                <label className="text-zinc-300 text-sm font-medium">Hours/week on manual reporting</label>
                <span className="font-mono text-violet-400 text-sm font-bold">{hoursPerWeek} hrs</span>
              </div>
              <input
                type="range"
                min={5}
                max={60}
                step={5}
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-full appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none
                  [&::-webkit-slider-thumb]:w-5
                  [&::-webkit-slider-thumb]:h-5
                  [&::-webkit-slider-thumb]:rounded-full
                  [&::-webkit-slider-thumb]:bg-violet-500
                  [&::-webkit-slider-thumb]:cursor-pointer"
              />
              <div className="flex justify-between font-mono text-zinc-600 text-xs mt-1">
                <span>5 hrs</span><span>60 hrs</span>
              </div>
            </div>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {[
              {
                label: "Analyst time saved",
                value: results.timeCostSaved,
                desc: "60% reduction in manual reporting hours",
                color: "violet",
              },
              {
                label: "Revenue leakage recovered",
                value: results.revenueLeakRecovery,
                desc: "Avg 3.5% revenue identified through anomaly detection",
                color: "cyan",
              },
              {
                label: "Data-driven growth lift",
                value: results.dataDecisionLift,
                desc: "25% of 8% avg revenue growth from better decisions",
                color: "violet",
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-zinc-950 border border-zinc-800 rounded-xl p-5"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-zinc-400 text-sm">{item.label}</span>
                  <span
                    className={`font-grotesk font-bold text-xl ${
                      item.color === "violet" ? "text-violet-400" : "text-cyan-400"
                    }`}
                  >
                    +{fmt(item.value)}
                  </span>
                </div>
                <p className="font-mono text-zinc-600 text-xs">{item.desc}</p>
              </motion.div>
            ))}

            {/* Total */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-gradient-to-br from-violet-600/20 to-cyan-500/20 border border-violet-500/30 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-grotesk font-bold text-white text-lg">Year 1 Net ROI</span>
                <div className="font-mono text-emerald-400 text-xs bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                  {results.roiMultiple}x return
                </div>
              </div>
              <div className="font-grotesk font-bold text-5xl text-white mb-2">
                {fmt(results.netROI)}
              </div>
              <p className="text-zinc-400 text-sm">
                After DataForge subscription cost (~$10,788/yr Growth plan)
              </p>

              <a
                href="#demo"
                className="mt-6 flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-grotesk font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity"
              >
                See This ROI In Action
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
