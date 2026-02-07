"use client";

import { motion } from "framer-motion";
import { Keyboard, ArrowRight, Zap } from "lucide-react";

const shortcuts = [
  {
    keys: ["Ctrl", "Shift", "S"],
    action: "Region Capture",
    description: "Capture a selected region of your screen",
    color: "from-blue-500 to-cyan-500",
  },
  {
    keys: ["Ctrl", "Shift", "F"],
    action: "Fullscreen",
    description: "Capture your entire screen instantly",
    color: "from-purple-500 to-pink-500",
  },
  {
    keys: ["Ctrl", "Shift", "W"],
    action: "Window Capture",
    description: "Capture a specific window",
    color: "from-amber-500 to-orange-500",
  },
  {
    keys: ["Ctrl", "Shift", "D"],
    action: "Delayed Capture",
    description: "5-second delay before capturing",
    color: "from-emerald-500 to-teal-500",
  },
  {
    keys: ["Ctrl", "Z"],
    action: "Undo",
    description: "Undo last annotation",
    color: "from-rose-500 to-red-500",
  },
  {
    keys: ["Ctrl", "S"],
    action: "Save",
    description: "Save screenshot to disk",
    color: "from-indigo-500 to-purple-500",
  },
  {
    keys: ["Ctrl", "C"],
    action: "Copy",
    description: "Copy to clipboard",
    color: "from-cyan-500 to-blue-500",
  },
  {
    keys: ["Esc"],
    action: "Cancel",
    description: "Cancel current operation",
    color: "from-zinc-500 to-zinc-600",
  },
];

export default function KeyboardShortcuts() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-zinc-950" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/20 rounded-full text-indigo-300 text-sm font-medium mb-6 border border-indigo-500/30">
            <Keyboard size={16} />
            Keyboard Shortcuts
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Work at the{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Speed of Thought
            </span>
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Master these shortcuts to capture and edit screenshots faster than ever
          </p>
        </motion.div>

        {/* Shortcuts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {shortcuts.map((shortcut, index) => (
            <motion.div
              key={shortcut.action}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative p-5 bg-zinc-900/80 backdrop-blur-xl rounded-2xl border border-zinc-800 hover:border-indigo-500/50 transition-all"
            >
              {/* Glow on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-r ${shortcut.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity`} />
              
              {/* Keys */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {shortcut.keys.map((key, keyIndex) => (
                  <span key={keyIndex} className="flex items-center gap-1">
                    <kbd className="px-3 py-1.5 bg-zinc-800 border border-zinc-700 rounded-lg text-sm font-mono text-zinc-300 shadow-lg shadow-black/20 group-hover:border-indigo-500/30 transition-colors">
                      {key}
                    </kbd>
                    {keyIndex < shortcut.keys.length - 1 && (
                      <span className="text-zinc-600 text-xs">+</span>
                    )}
                  </span>
                ))}
              </div>

              {/* Action */}
              <h3 className="font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors">
                {shortcut.action}
              </h3>
              <p className="text-sm text-zinc-500">
                {shortcut.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-zinc-900/80 backdrop-blur-xl rounded-full border border-zinc-800">
            <Zap size={18} className="text-amber-400" />
            <span className="text-zinc-400 text-sm">
              All shortcuts are fully customizable in Settings
            </span>
            <ArrowRight size={16} className="text-zinc-500" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
