"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Camera, 
  Wand2, 
  Share2, 
  ArrowRight,
  Play,
  Sparkles,
  MousePointer,
  Download
} from "lucide-react";
import Image from "next/image";

const steps = [
  {
    id: 1,
    title: "Capture",
    subtitle: "Take the perfect shot",
    description: "Use customizable hotkeys or click to capture any region, window, or your entire screen. Smart edge detection makes selection effortless.",
    icon: Camera,
    color: "from-blue-500 to-cyan-500",
    features: ["Region selection", "Window capture", "Fullscreen", "Delayed capture"],
  },
  {
    id: 2,
    title: "Annotate",
    subtitle: "Add context and clarity",
    description: "Powerful annotation tools let you add arrows, shapes, text, blur sensitive areas, and spotlight important sections.",
    icon: Wand2,
    color: "from-purple-500 to-pink-500",
    features: ["Arrows & shapes", "Text annotations", "Blur & spotlight", "Color picker"],
  },
  {
    id: 3,
    title: "Beautify",
    subtitle: "Make it stunning",
    description: "Transform your screenshots with gradient backgrounds, shadows, rounded corners, and device frames for a professional look.",
    icon: Sparkles,
    color: "from-amber-500 to-orange-500",
    features: ["Gradient backgrounds", "Custom shadows", "Device frames", "Auto-enhance"],
  },
  {
    id: 4,
    title: "Export",
    subtitle: "Share anywhere",
    description: "Save in multiple formats, copy to clipboard, or upload directly to the cloud. Perfect for any workflow.",
    icon: Share2,
    color: "from-emerald-500 to-teal-500",
    features: ["PNG, JPEG, WebP", "Copy to clipboard", "Cloud upload", "Custom sizing"],
  },
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(1);
  const currentStep = steps.find(s => s.id === activeStep)!;

  return (
    <section id="how-it-works" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-indigo-50/20 to-white dark:from-zinc-950 dark:via-zinc-900/50 dark:to-zinc-950" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-6">
            <Play size={16} />
            How It Works
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-white mb-6 tracking-tight">
            Four Simple Steps to{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Perfect Screenshots
            </span>
          </h2>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            From capture to share in seconds. No complex setup required.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Steps Navigation */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                whileHover={{ x: 8 }}
                className={`group relative p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                  activeStep === step.id
                    ? "bg-white dark:bg-zinc-800 shadow-xl border-2 border-indigo-500"
                    : "bg-white/50 dark:bg-zinc-800/30 border-2 border-transparent hover:border-zinc-200 dark:hover:border-zinc-700"
                }`}
              >
                <div className="flex items-start gap-5">
                  {/* Step Number & Icon */}
                  <div className="relative">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${step.color} flex items-center justify-center shadow-lg ${
                      activeStep === step.id ? "scale-110" : ""
                    } transition-transform`}>
                      <step.icon className="w-7 h-7 text-white" />
                    </div>
                    {index < steps.length - 1 && (
                      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-0.5 h-8 bg-zinc-200 dark:bg-zinc-700" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className={`text-sm font-bold ${
                        activeStep === step.id 
                          ? "text-indigo-600 dark:text-indigo-400" 
                          : "text-zinc-400"
                      }`}>
                        Step {step.id}
                      </span>
                      {activeStep === step.id && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="px-2 py-0.5 bg-indigo-100 dark:bg-indigo-900/50 rounded-full text-xs font-medium text-indigo-600 dark:text-indigo-400"
                        >
                          Active
                        </motion.div>
                      )}
                    </div>
                    <h3 className={`text-xl font-bold mb-1 ${
                      activeStep === step.id 
                        ? "text-zinc-900 dark:text-white" 
                        : "text-zinc-600 dark:text-zinc-400"
                    }`}>
                      {step.title}
                    </h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-500">
                      {step.subtitle}
                    </p>

                    {/* Expanded Content */}
                    <AnimatePresence>
                      {activeStep === step.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="mt-4"
                        >
                          <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                            {step.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {step.features.map((feature) => (
                              <span
                                key={feature}
                                className="px-3 py-1 bg-zinc-100 dark:bg-zinc-700 rounded-full text-xs font-medium text-zinc-600 dark:text-zinc-300"
                              >
                                {feature}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Arrow */}
                  <ArrowRight 
                    className={`w-5 h-5 transition-all ${
                      activeStep === step.id 
                        ? "text-indigo-500 translate-x-1" 
                        : "text-zinc-300 dark:text-zinc-600"
                    }`}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Interactive Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                {/* Glow Effect */}
                <div className={`absolute -inset-4 bg-gradient-to-r ${currentStep.color} rounded-3xl opacity-20 blur-2xl`} />
                
                {/* Preview Card */}
                <div className="relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-700 shadow-2xl bg-white dark:bg-zinc-800">
                  {/* Header */}
                  <div className={`p-6 bg-gradient-to-r ${currentStep.color}`}>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center">
                        <currentStep.icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <div className="text-white/70 text-sm font-medium">Step {currentStep.id}</div>
                        <div className="text-white text-2xl font-bold">{currentStep.title}</div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <p className="text-lg text-zinc-700 dark:text-zinc-300 mb-8">
                      {currentStep.description}
                    </p>

                    {/* Feature Pills */}
                    <div className="grid grid-cols-2 gap-3">
                      {currentStep.features.map((feature, index) => (
                        <motion.div
                          key={feature}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center gap-3 p-4 bg-zinc-50 dark:bg-zinc-700/50 rounded-xl"
                        >
                          <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${currentStep.color} flex items-center justify-center`}>
                            <MousePointer className="w-4 h-4 text-white" />
                          </div>
                          <span className="font-medium text-zinc-700 dark:text-zinc-300">
                            {feature}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="p-6 bg-zinc-50 dark:bg-zinc-800/50 border-t border-zinc-200 dark:border-zinc-700">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {steps.map((step) => (
                          <button
                            key={step.id}
                            onClick={() => setActiveStep(step.id)}
                            className={`w-3 h-3 rounded-full transition-all ${
                              activeStep === step.id
                                ? `bg-gradient-to-r ${currentStep.color} w-8`
                                : "bg-zinc-300 dark:bg-zinc-600 hover:bg-zinc-400"
                            }`}
                          />
                        ))}
                      </div>
                      <button
                        onClick={() => setActiveStep(activeStep < 4 ? activeStep + 1 : 1)}
                        className="flex items-center gap-2 px-4 py-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-lg font-medium hover:opacity-90 transition-opacity"
                      >
                        Next Step
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <a
            href="#download"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-semibold text-lg shadow-xl shadow-indigo-500/25 hover:shadow-2xl hover:shadow-indigo-500/30 transition-all hover:scale-105"
          >
            <Download size={22} />
            Start Capturing Now
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
