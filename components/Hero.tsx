"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

// Animated chart component
function AnimatedChart() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const bars = [
    { height: 40, color: "violet", delay: 0 },
    { height: 65, color: "cyan", delay: 0.1 },
    { height: 45, color: "violet", delay: 0.2 },
    { height: 85, color: "cyan", delay: 0.3 },
    { height: 55, color: "violet", delay: 0.4 },
    { height: 95, color: "cyan", delay: 0.5 },
    { height: 70, color: "violet", delay: 0.6 },
    { height: 100, color: "cyan", delay: 0.7 },
    { height: 80, color: "violet", delay: 0.8 },
    { height: 90, color: "cyan", delay: 0.9 },
  ];

  const linePoints = "20,160 80,120 140,140 200,80 260,110 320,60 380,40 440,70 500,30 560,50";

  return (
    <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-5 overflow-hidden">
      {/* Chart header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="font-grotesk font-semibold text-white text-sm">Revenue Attribution</div>
          <div className="font-mono text-zinc-500 text-xs">Last 30 days • Live</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
          <span className="text-cyan-400 text-xs font-mono">LIVE</span>
        </div>
      </div>

      {/* Line chart */}
      <div className="relative h-40 mb-4">
        <svg viewBox="0 0 580 180" className="w-full h-full" preserveAspectRatio="none">
          {/* Grid lines */}
          {[0, 45, 90, 135, 180].map((y) => (
            <line key={y} x1="0" y1={y} x2="580" y2={y} stroke="#3f3f46" strokeWidth="0.5" strokeDasharray="4,4" />
          ))}

          {/* Area fill */}
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>

          {animate && (
            <>
              <motion.path
                d={`M 20,160 80,120 140,140 200,80 260,110 320,60 380,40 440,70 500,30 560,50 560,180 20,180 Z`}
                fill="url(#areaGradient)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
              <motion.polyline
                points={linePoints}
                fill="none"
                stroke="url(#lineGradient)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.8, ease: "easeOut" }}
              />
              {/* Data points */}
              {linePoints.split(" ").map((pt, i) => {
                const [x, y] = pt.split(",").map(Number);
                return (
                  <motion.circle
                    key={i}
                    cx={x}
                    cy={y}
                    r="4"
                    fill="#06B6D4"
                    stroke="#09090B"
                    strokeWidth="2"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.2 * i + 0.5 }}
                  />
                );
              })}
            </>
          )}
        </svg>
      </div>

      {/* Bar chart */}
      <div className="flex items-end gap-2 h-16">
        {bars.map((bar, i) => (
          <motion.div
            key={i}
            className={`flex-1 rounded-t-sm ${bar.color === "violet" ? "bg-violet-600/60" : "bg-cyan-500/60"}`}
            initial={{ height: 0 }}
            animate={animate ? { height: `${bar.height}%` } : { height: 0 }}
            transition={{ duration: 0.6, delay: bar.delay, ease: "easeOut" }}
            style={{ alignSelf: "flex-end" }}
          />
        ))}
      </div>

      {/* Metrics row */}
      <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-zinc-800">
        {[
          { label: "Total Revenue", value: "$2.4M", delta: "+28%" },
          { label: "Conversion Rate", value: "12.7%", delta: "+4.2%" },
          { label: "CAC", value: "$142", delta: "-18%" },
        ].map((m) => (
          <div key={m.label}>
            <div className="font-mono text-zinc-500 text-xs">{m.label}</div>
            <div className="font-grotesk font-bold text-white text-sm">{m.value}</div>
            <div className="font-mono text-cyan-400 text-xs">{m.delta}</div>
          </div>
        ))}
      </div>

      {/* Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-violet-600/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-zinc-950">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid-pattern opacity-100" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 border border-violet-500/30 bg-violet-600/10 text-violet-300 text-xs font-mono px-4 py-1.5 rounded-full mb-6"
          >
            <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-pulse" />
            NEW — AI-powered anomaly detection now live
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-grotesk text-5xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            Turn Raw Data Into{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Revenue
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 text-xl max-w-lg mb-10 leading-relaxed"
          >
            DataForge connects your entire data stack, applies AI-powered analytics,
            and delivers insights that directly impact your bottom line.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <a
              href="#demo"
              className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold text-base px-8 py-4 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-violet-900/30"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Get Live Demo
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-semibold text-base px-8 py-4 rounded-xl transition-colors"
            >
              Explore Features
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-6"
          >
            {[
              { value: "2,400+", label: "Companies" },
              { value: "$8.2B", label: "Revenue Tracked" },
              { value: "99.9%", label: "Uptime SLA" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-grotesk font-bold text-2xl text-white">{stat.value}</div>
                <div className="font-mono text-zinc-500 text-xs">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Chart */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <AnimatedChart />
        </motion.div>
      </div>

      {/* Scroll */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-zinc-700 rounded-full flex items-start justify-center pt-2">
          <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
