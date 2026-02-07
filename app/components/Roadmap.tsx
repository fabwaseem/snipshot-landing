"use client";

import { motion } from "framer-motion";
import { 
  CheckCircle, 
  Clock, 
  Sparkles, 
  Rocket, 
  Target,
  Calendar,
  ArrowRight,
  ExternalLink
} from "lucide-react";

const roadmapItems = [
  {
    quarter: "Q4 2024",
    status: "completed",
    title: "Foundation",
    items: [
      { text: "Core capture functionality", done: true },
      { text: "Annotation tools (arrows, shapes, text)", done: true },
      { text: "Background customization", done: true },
      { text: "Multiple export formats", done: true },
    ],
  },
  {
    quarter: "Q1 2025",
    status: "in-progress",
    title: "Enhancement",
    items: [
      { text: "Cloud upload integration", done: true },
      { text: "Device frames & mockups", done: true },
      { text: "Advanced blur & spotlight", done: false },
      { text: "Scrolling capture", done: false },
    ],
  },
  {
    quarter: "Q2 2025",
    status: "planned",
    title: "AI Features",
    items: [
      { text: "AI-powered auto-beautify", done: false },
      { text: "Smart annotation suggestions", done: false },
      { text: "OCR text extraction", done: false },
      { text: "Background removal", done: false },
    ],
  },
  {
    quarter: "Q3 2025",
    status: "planned",
    title: "Platform Expansion",
    items: [
      { text: "macOS support", done: false },
      { text: "Linux support", done: false },
      { text: "Cross-device sync", done: false },
      { text: "Plugin/extension system", done: false },
    ],
  },
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case "completed":
      return <CheckCircle className="w-5 h-5 text-emerald-500" />;
    case "in-progress":
      return <Clock className="w-5 h-5 text-amber-500" />;
    default:
      return <Target className="w-5 h-5 text-zinc-400" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "completed":
      return "from-emerald-500 to-teal-500";
    case "in-progress":
      return "from-amber-500 to-orange-500";
    default:
      return "from-zinc-500 to-zinc-600";
  }
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case "completed":
      return { text: "Completed", bg: "bg-emerald-100 dark:bg-emerald-500/20", color: "text-emerald-600 dark:text-emerald-400" };
    case "in-progress":
      return { text: "In Progress", bg: "bg-amber-100 dark:bg-amber-500/20", color: "text-amber-600 dark:text-amber-400" };
    default:
      return { text: "Planned", bg: "bg-zinc-100 dark:bg-zinc-700", color: "text-zinc-600 dark:text-zinc-400" };
  }
};

export default function Roadmap() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-950" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-6">
            <Rocket size={16} />
            Roadmap
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-white mb-6 tracking-tight">
            What&apos;s{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Coming Next
            </span>
          </h2>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            We&apos;re constantly improving Snipshot. Here&apos;s what we&apos;re working on.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-zinc-300 dark:to-zinc-700" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {roadmapItems.map((item, index) => {
              const badge = getStatusBadge(item.status);
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={item.quarter}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start gap-8 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 border-4 border-white dark:border-zinc-900 shadow-lg z-10" />

                  {/* Content Card */}
                  <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? "md:pr-8" : "md:pl-8"}`}>
                    <motion.div
                      whileHover={{ y: -5 }}
                      className={`p-6 rounded-2xl border transition-all ${
                        item.status === "in-progress"
                          ? "bg-amber-50/50 dark:bg-amber-500/5 border-amber-200 dark:border-amber-500/30 shadow-lg shadow-amber-500/10"
                          : "bg-white dark:bg-zinc-800/50 border-zinc-200 dark:border-zinc-700"
                      }`}
                    >
                      {/* Header */}
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${getStatusColor(item.status)}`}>
                          {item.status === "in-progress" ? (
                            <Sparkles className="w-4 h-4 text-white" />
                          ) : (
                            <Calendar className="w-4 h-4 text-white" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                            {item.quarter}
                          </div>
                          <div className="font-bold text-zinc-900 dark:text-white">
                            {item.title}
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${badge.bg} ${badge.color}`}>
                          {badge.text}
                        </span>
                      </div>

                      {/* Items */}
                      <ul className="space-y-2">
                        {item.items.map((task, taskIndex) => (
                          <li
                            key={taskIndex}
                            className="flex items-center gap-2 text-sm"
                          >
                            {task.done ? (
                              <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                            ) : (
                              <div className="w-4 h-4 rounded-full border-2 border-zinc-300 dark:border-zinc-600 flex-shrink-0" />
                            )}
                            <span className={task.done ? "text-zinc-700 dark:text-zinc-300" : "text-zinc-500 dark:text-zinc-400"}>
                              {task.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 dark:from-indigo-500/20 dark:to-purple-500/20 rounded-2xl border border-indigo-200 dark:border-indigo-500/30">
            <div className="text-center sm:text-left">
              <div className="font-semibold text-zinc-900 dark:text-white mb-1">
                Have a feature request?
              </div>
              <div className="text-sm text-zinc-600 dark:text-zinc-400">
                We&apos;d love to hear your ideas!
              </div>
            </div>
            <a
              href="https://github.com/fabwaseem/snipshot/issues/new"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-xl font-medium hover:opacity-90 transition-opacity"
            >
              Submit Feature Request
              <ExternalLink size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
