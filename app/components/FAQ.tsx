"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle, MessageCircle } from "lucide-react";

const faqs = [
  {
    category: "General",
    items: [
      {
        question: "What is Snipshot?",
        answer: "Snipshot is a modern, lightweight screenshot tool for Windows built with Go and Wails. It offers powerful capture, annotation, and beautification features with a stunning glassmorphism UI, all in a package that's 90% smaller than Electron-based alternatives."
      },
      {
        question: "Is Snipshot really free?",
        answer: "Yes, Snipshot is completely free and open source. There are no hidden costs, subscriptions, or premium features locked behind a paywall. All features are available to everyone, forever."
      },
      {
        question: "What operating systems does Snipshot support?",
        answer: "Currently, Snipshot is available for Windows 10 and Windows 11. We're exploring support for macOS and Linux in future releases. Stay tuned to our GitHub for updates!"
      },
      {
        question: "How is Snipshot different from other screenshot tools?",
        answer: "Snipshot combines the best features of premium tools with a lightweight, native architecture. You get professional beautification options (gradient backgrounds, shadows, device frames), powerful annotation tools, and a beautiful UI - all in a ~10MB package with native performance."
      },
    ]
  },
  {
    category: "Features",
    items: [
      {
        question: "What capture modes are available?",
        answer: "Snipshot supports multiple capture modes: Region selection (drag to capture any area), Window capture (click to capture a specific window), Fullscreen capture, and Scrolling capture for long content. All modes support customizable hotkeys."
      },
      {
        question: "Can I customize the keyboard shortcuts?",
        answer: "Absolutely! All hotkeys are fully customizable through the settings panel. You can set different shortcuts for each capture mode and annotation tool to match your workflow."
      },
      {
        question: "What export formats are supported?",
        answer: "Snipshot supports PNG (lossless), JPEG (with quality settings), and WebP formats. You can also copy directly to clipboard, and we're adding cloud upload support to Imgur and custom S3 buckets."
      },
      {
        question: "Does Snipshot have annotation tools?",
        answer: "Yes! Snipshot includes a comprehensive annotation toolkit: arrows, rectangles, ellipses, freehand drawing, text with formatting options, blur/pixelate for sensitive information, spotlight to highlight areas, and step numbering for tutorials."
      },
    ]
  },
  {
    category: "Technical",
    items: [
      {
        question: "Why is Snipshot so lightweight?",
        answer: "Snipshot is built with Go and Wails instead of Electron. While Electron bundles an entire Chromium browser (~150MB+), Wails uses the system's native WebView, resulting in a ~10MB executable with native performance and minimal memory usage."
      },
      {
        question: "Does Snipshot auto-update?",
        answer: "The installer version includes automatic update checking. When a new version is available, you'll be notified and can update with a single click. The portable version requires manual updates from our GitHub releases."
      },
      {
        question: "Is my data private?",
        answer: "100%. Snipshot runs entirely locally on your machine. We don't collect any data, analytics, or telemetry. Your screenshots never leave your computer unless you explicitly choose to upload them to a cloud service."
      },
      {
        question: "Can I contribute to Snipshot?",
        answer: "We'd love your contributions! Snipshot is open source under the MIT license. Visit our GitHub repository to report bugs, suggest features, or submit pull requests. We have a welcoming community and clear contribution guidelines."
      },
    ]
  }
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <section id="faq" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-950" />
      
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-6">
            <HelpCircle size={16} />
            FAQ
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-white mb-6 tracking-tight">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Everything you need to know about Snipshot
          </p>
        </motion.div>

        {/* FAQ Categories */}
        <div className="space-y-12">
          {faqs.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              {/* Category Header */}
              <h3 className="text-lg font-bold text-indigo-600 dark:text-indigo-400 mb-4 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-indigo-500 rounded-full" />
                {category.category}
              </h3>

              {/* Questions */}
              <div className="space-y-3">
                {category.items.map((item, itemIndex) => {
                  const id = `${category.category}-${itemIndex}`;
                  const isOpen = openItems.includes(id);

                  return (
                    <motion.div
                      key={id}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      className={`rounded-2xl border transition-all duration-300 ${
                        isOpen
                          ? "bg-white dark:bg-zinc-800 border-indigo-200 dark:border-indigo-500/30 shadow-lg"
                          : "bg-white/50 dark:bg-zinc-800/30 border-zinc-200 dark:border-zinc-700 hover:border-indigo-200 dark:hover:border-indigo-500/30"
                      }`}
                    >
                      <button
                        onClick={() => toggleItem(id)}
                        className="w-full px-6 py-5 flex items-center justify-between text-left"
                      >
                        <span className={`font-semibold pr-4 ${
                          isOpen 
                            ? "text-zinc-900 dark:text-white" 
                            : "text-zinc-700 dark:text-zinc-300"
                        }`}>
                          {item.question}
                        </span>
                        <motion.div
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                            isOpen
                              ? "bg-indigo-500 text-white"
                              : "bg-zinc-100 dark:bg-zinc-700 text-zinc-500 dark:text-zinc-400"
                          }`}
                        >
                          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                        </motion.div>
                      </button>
                      
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-6 text-zinc-600 dark:text-zinc-400 leading-relaxed">
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 dark:from-indigo-500/20 dark:to-purple-500/20 rounded-2xl border border-indigo-200 dark:border-indigo-500/30">
            <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <div className="text-center sm:text-left">
              <div className="font-semibold text-zinc-900 dark:text-white mb-1">
                Still have questions?
              </div>
              <div className="text-sm text-zinc-600 dark:text-zinc-400">
                Open an issue on GitHub or join our community discussions
              </div>
            </div>
            <a
              href="https://github.com/fabwaseem/snipshot/discussions"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-xl font-medium hover:opacity-90 transition-opacity"
            >
              Get in Touch
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
