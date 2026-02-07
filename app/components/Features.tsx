"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  Palette,
  Square,
  Type,
  ArrowRight,
  Sparkles,
  Maximize2,
  Image as ImageIcon,
  Download,
  Wand2,
  Layers,
  MousePointer,
  Settings,
  Share2,
  Cloud,
  Shield,
  Zap,
} from "lucide-react";

const featureCategories = [
  {
    id: "capture",
    label: "Capture",
    icon: Camera,
    description: "Multiple ways to capture your screen",
    features: [
      {
        icon: Camera,
        title: "Multiple Capture Modes",
        description: "Fullscreen, region selection, window capture, and scrolling capture for any scenario.",
        gradient: "from-blue-500 to-cyan-500",
      },
      {
        icon: MousePointer,
        title: "Smart Selection",
        description: "Intelligent edge detection that snaps to windows and UI elements automatically.",
        gradient: "from-cyan-500 to-teal-500",
      },
      {
        icon: Zap,
        title: "Instant Capture",
        description: "Capture screenshots in milliseconds with customizable global hotkeys.",
        gradient: "from-amber-500 to-orange-500",
      },
    ],
  },
  {
    id: "annotate",
    label: "Annotate",
    icon: Wand2,
    description: "Powerful annotation and editing tools",
    features: [
      {
        icon: Palette,
        title: "Rich Annotation Tools",
        description: "Shapes, arrows, text, blur, and spotlight with full styling controls.",
        gradient: "from-pink-500 to-rose-500",
      },
      {
        icon: Type,
        title: "Text Annotations",
        description: "Rich text with multiple fonts, sizes, colors, and formatting options.",
        gradient: "from-indigo-500 to-purple-500",
      },
      {
        icon: Square,
        title: "Custom Shapes",
        description: "Rectangles, ellipses, and polygons with adjustable styles and effects.",
        gradient: "from-violet-500 to-purple-500",
      },
    ],
  },
  {
    id: "beautify",
    label: "Beautify",
    icon: Sparkles,
    description: "Make your screenshots stunning",
    features: [
      {
        icon: ImageIcon,
        title: "Background Options",
        description: "Transparent, solid colors, 24+ gradient presets, or custom background images.",
        gradient: "from-emerald-500 to-teal-500",
      },
      {
        icon: Layers,
        title: "Shadow & Effects",
        description: "Add professional shadows, rounded corners, and device frames.",
        gradient: "from-blue-500 to-indigo-500",
      },
      {
        icon: Wand2,
        title: "Auto-Enhance",
        description: "One-click enhancement that automatically beautifies your screenshots.",
        gradient: "from-fuchsia-500 to-pink-500",
      },
    ],
  },
  {
    id: "export",
    label: "Export",
    icon: Share2,
    description: "Share and export anywhere",
    features: [
      {
        icon: Download,
        title: "Multiple Formats",
        description: "Export as PNG, JPEG, WebP, or copy directly to clipboard.",
        gradient: "from-orange-500 to-red-500",
      },
      {
        icon: Maximize2,
        title: "Custom Sizing",
        description: "Resize to any dimension with social media presets included.",
        gradient: "from-green-500 to-emerald-500",
      },
      {
        icon: Cloud,
        title: "Cloud Upload",
        description: "Upload directly to Imgur, Cloudinary, or your custom S3 bucket.",
        gradient: "from-sky-500 to-blue-500",
      },
    ],
  },
];

const allFeatures = [
  { icon: Camera, text: "Region Capture" },
  { icon: Maximize2, text: "Fullscreen" },
  { icon: Square, text: "Window Capture" },
  { icon: Wand2, text: "Smart Select" },
  { icon: ArrowRight, text: "Arrows" },
  { icon: Type, text: "Text Tool" },
  { icon: Palette, text: "Color Picker" },
  { icon: Layers, text: "Layers" },
  { icon: Sparkles, text: "Effects" },
  { icon: ImageIcon, text: "Backgrounds" },
  { icon: Download, text: "Quick Export" },
  { icon: Share2, text: "Share" },
  { icon: Cloud, text: "Cloud Sync" },
  { icon: Settings, text: "Hotkeys" },
  { icon: Shield, text: "Privacy" },
  { icon: Zap, text: "Fast" },
];

export default function Features() {
  const [activeCategory, setActiveCategory] = useState("capture");

  const activeData = featureCategories.find((c) => c.id === activeCategory)!;

  return (
    <section id="features" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-indigo-50/30 to-white dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950" />
      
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
            <Sparkles size={16} />
            Powerful Features
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-white mb-6 tracking-tight">
            Everything You Need,{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Nothing You Don&apos;t
            </span>
          </h2>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Professional screenshot capture and annotation tools at your fingertips
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {featureCategories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`relative flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                activeCategory === category.id
                  ? "text-white shadow-lg shadow-indigo-500/25"
                  : "text-zinc-600 dark:text-zinc-400 bg-white dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 hover:border-indigo-500/50"
              }`}
            >
              {activeCategory === category.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl"
                  transition={{ type: "spring", duration: 0.5 }}
                />
              )}
              <category.icon size={18} className="relative z-10" />
              <span className="relative z-10">{category.label}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Features Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="mb-20"
          >
            {/* Category Description */}
            <p className="text-center text-zinc-600 dark:text-zinc-400 mb-10 text-lg">
              {activeData.description}
            </p>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              {activeData.features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group relative p-8 rounded-2xl bg-white dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/50 shadow-xl hover:shadow-2xl transition-all overflow-hidden"
                >
                  {/* Gradient Background on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity`} />
                  
                  {/* Icon */}
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${feature.gradient} mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Arrow */}
                  <div className="mt-6 flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Learn more</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* All Features Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white dark:from-zinc-950 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white dark:from-zinc-950 to-transparent z-10" />
          
          <div className="overflow-hidden py-8">
            <motion.div
              className="flex gap-4"
              animate={{ x: [0, -1920] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            >
              {[...allFeatures, ...allFeatures].map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 bg-zinc-100 dark:bg-zinc-800/50 rounded-full text-sm text-zinc-700 dark:text-zinc-300 whitespace-nowrap border border-zinc-200 dark:border-zinc-700"
                >
                  <feature.icon size={16} className="text-indigo-500" />
                  <span>{feature.text}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
