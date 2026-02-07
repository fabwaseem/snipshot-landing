"use client";

import { motion } from "framer-motion";
import { Check, X, Minus, Zap, Crown } from "lucide-react";

const competitors = [
  { name: "Snipshot", highlight: true },
  { name: "Snagit", highlight: false },
  { name: "Greenshot", highlight: false },
  { name: "ShareX", highlight: false },
  { name: "Lightshot", highlight: false },
];

const features = [
  {
    category: "Core Features",
    items: [
      { name: "Region Capture", snipshot: true, snagit: true, greenshot: true, sharex: true, lightshot: true },
      { name: "Window Capture", snipshot: true, snagit: true, greenshot: true, sharex: true, lightshot: true },
      { name: "Scrolling Capture", snipshot: true, snagit: true, greenshot: false, sharex: true, lightshot: false },
      { name: "Delayed Capture", snipshot: true, snagit: true, greenshot: true, sharex: true, lightshot: false },
    ],
  },
  {
    category: "Annotation Tools",
    items: [
      { name: "Text Annotations", snipshot: true, snagit: true, greenshot: true, sharex: true, lightshot: true },
      { name: "Arrows & Shapes", snipshot: true, snagit: true, greenshot: true, sharex: true, lightshot: true },
      { name: "Spotlight/Blur", snipshot: true, snagit: true, greenshot: false, sharex: true, lightshot: false },
      { name: "Step Numbers", snipshot: true, snagit: true, greenshot: false, sharex: true, lightshot: false },
    ],
  },
  {
    category: "Beautification",
    items: [
      { name: "Gradient Backgrounds", snipshot: true, snagit: false, greenshot: false, sharex: false, lightshot: false },
      { name: "Device Frames", snipshot: true, snagit: true, greenshot: false, sharex: false, lightshot: false },
      { name: "Custom Shadows", snipshot: true, snagit: true, greenshot: false, sharex: false, lightshot: false },
      { name: "Glassmorphism UI", snipshot: true, snagit: false, greenshot: false, sharex: false, lightshot: false },
    ],
  },
  {
    category: "Performance",
    items: [
      { name: "Native Performance", snipshot: true, snagit: false, greenshot: true, sharex: true, lightshot: true },
      { name: "Lightweight (<50MB)", snipshot: true, snagit: false, greenshot: true, sharex: false, lightshot: true },
      { name: "Low Memory Usage", snipshot: true, snagit: false, greenshot: true, sharex: "partial", lightshot: true },
      { name: "Fast Startup", snipshot: true, snagit: false, greenshot: true, sharex: "partial", lightshot: true },
    ],
  },
  {
    category: "Pricing & Access",
    items: [
      { name: "Free to Use", snipshot: true, snagit: false, greenshot: true, sharex: true, lightshot: true },
      { name: "Open Source", snipshot: true, snagit: false, greenshot: true, sharex: true, lightshot: false },
      { name: "No Ads", snipshot: true, snagit: true, greenshot: true, sharex: true, lightshot: false },
      { name: "No Account Required", snipshot: true, snagit: true, greenshot: true, sharex: true, lightshot: "partial" },
    ],
  },
];

const renderValue = (value: boolean | string, isHighlight: boolean) => {
  if (value === true) {
    return (
      <div className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${
        isHighlight 
          ? "bg-emerald-500 text-white" 
          : "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400"
      }`}>
        <Check size={14} strokeWidth={3} />
      </div>
    );
  }
  if (value === false) {
    return (
      <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-zinc-100 dark:bg-zinc-700 text-zinc-400">
        <X size={14} strokeWidth={2} />
      </div>
    );
  }
  return (
    <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400">
      <Minus size={14} strokeWidth={2} />
    </div>
  );
};

export default function Comparison() {
  return (
    <section id="comparison" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-zinc-50 dark:bg-zinc-900" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-6">
            <Zap size={16} />
            Compare Tools
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-white mb-6 tracking-tight">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Snipshot?
            </span>
          </h2>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            See how Snipshot compares to other popular screenshot tools
          </p>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="overflow-x-auto"
        >
          <div className="min-w-[800px]">
            {/* Header */}
            <div className="grid grid-cols-6 gap-4 mb-4 px-4">
              <div className="col-span-1"></div>
              {competitors.map((competitor, index) => (
                <motion.div
                  key={competitor.name}
                  initial={{ opacity: 0, y: -20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`text-center py-4 px-2 rounded-xl ${
                    competitor.highlight
                      ? "bg-gradient-to-b from-indigo-500 to-purple-600 text-white shadow-xl shadow-indigo-500/25"
                      : "bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700"
                  }`}
                >
                  {competitor.highlight && (
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Crown size={14} className="text-amber-300" />
                      <span className="text-xs font-medium text-indigo-200">Best Choice</span>
                    </div>
                  )}
                  <span className={`font-bold ${competitor.highlight ? "text-white" : "text-zinc-900 dark:text-white"}`}>
                    {competitor.name}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Feature Categories */}
            {features.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1 }}
                className="mb-6"
              >
                <div className="px-4 py-2 mb-2">
                  <span className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                    {category.category}
                  </span>
                </div>
                {category.items.map((item, itemIndex) => (
                  <div
                    key={item.name}
                    className={`grid grid-cols-6 gap-4 px-4 py-3 rounded-xl ${
                      itemIndex % 2 === 0
                        ? "bg-white dark:bg-zinc-800/50"
                        : "bg-zinc-50 dark:bg-zinc-800/30"
                    }`}
                  >
                    <div className="col-span-1 flex items-center">
                      <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        {item.name}
                      </span>
                    </div>
                    <div className="flex items-center justify-center">
                      {renderValue(item.snipshot, true)}
                    </div>
                    <div className="flex items-center justify-center">
                      {renderValue(item.snagit, false)}
                    </div>
                    <div className="flex items-center justify-center">
                      {renderValue(item.greenshot, false)}
                    </div>
                    <div className="flex items-center justify-center">
                      {renderValue(item.sharex, false)}
                    </div>
                    <div className="flex items-center justify-center">
                      {renderValue(item.lightshot, false)}
                    </div>
                  </div>
                ))}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-zinc-600 dark:text-zinc-400 mb-6">
            Ready to experience the best screenshot tool?
          </p>
          <a
            href="#download"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold shadow-xl shadow-indigo-500/25 hover:shadow-2xl hover:shadow-indigo-500/30 transition-shadow"
          >
            <Crown size={20} />
            Get Snipshot Free
          </a>
        </motion.div>
      </div>
    </section>
  );
}
