"use client";

import { motion } from "framer-motion";
import { Star, Quote, Twitter, MessageCircle } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Alex Chen",
    role: "Senior Developer @ Google",
    avatar: "AC",
    content: "Snipshot has completely replaced all my other screenshot tools. The annotation features are incredible and the UI is just beautiful.",
    rating: 5,
    platform: "twitter",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    name: "Sarah Johnson",
    role: "UI/UX Designer",
    avatar: "SJ",
    content: "Finally a screenshot tool that understands design. The glassmorphism UI is stunning and the export options are exactly what I need.",
    rating: 5,
    platform: "twitter",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    name: "Mike Williams",
    role: "Tech Blogger",
    avatar: "MW",
    content: "At just 10MB, Snipshot outperforms apps 10x its size. This is what modern software should look like. Highly recommended!",
    rating: 5,
    platform: "review",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    name: "Emma Davis",
    role: "Product Manager @ Microsoft",
    avatar: "ED",
    content: "The spotlight and annotation tools save me hours every week. Best screenshot tool I've ever used, and it's free!",
    rating: 5,
    platform: "twitter",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    name: "David Kim",
    role: "Indie Developer",
    avatar: "DK",
    content: "As a developer, I appreciate how lightweight this is. Built with Go and Wails - smart choice. Fast, reliable, beautiful.",
    rating: 5,
    platform: "review",
    gradient: "from-indigo-500 to-purple-500",
  },
  {
    name: "Lisa Thompson",
    role: "Content Creator",
    avatar: "LT",
    content: "The background presets and gradient options are amazing! My screenshots look so professional now. Can't go back to anything else.",
    rating: 5,
    platform: "twitter",
    gradient: "from-violet-500 to-purple-500",
  },
];

const logos = [
  "Microsoft", "Google", "Apple", "Amazon", "Netflix", "Spotify", "Discord", "Slack"
];

export default function Testimonials() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-50 via-white to-zinc-50 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-900" />
      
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
            <MessageCircle size={16} />
            What People Say
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-white mb-6 tracking-tight">
            Loved by{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Thousands
            </span>
          </h2>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Join the community of developers, designers, and creators who use Snipshot daily
          </p>
        </motion.div>

        {/* Company Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <p className="text-center text-sm text-zinc-500 dark:text-zinc-500 mb-8 font-medium uppercase tracking-wider">
            Trusted by teams at
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {logos.map((logo, index) => (
              <motion.div
                key={logo}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-xl md:text-2xl font-bold text-zinc-300 dark:text-zinc-700 hover:text-zinc-500 dark:hover:text-zinc-500 transition-colors cursor-default"
              >
                {logo}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="group relative p-6 rounded-2xl bg-white dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/50 shadow-xl hover:shadow-2xl transition-all"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote size={40} className="text-indigo-500" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-amber-400 fill-amber-400"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-zinc-700 dark:text-zinc-300 mb-6 leading-relaxed">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white font-bold shadow-lg`}>
                  {testimonial.avatar}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-zinc-900 dark:text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-zinc-500 dark:text-zinc-400">
                    {testimonial.role}
                  </div>
                </div>
                {testimonial.platform === "twitter" && (
                  <Twitter size={18} className="text-blue-400" />
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: "10K+", label: "Active Users" },
            { value: "50K+", label: "Screenshots/Day" },
            { value: "99.9%", label: "Uptime" },
            { value: "4.9/5", label: "Average Rating" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 rounded-2xl bg-gradient-to-br from-indigo-500/5 to-purple-500/5 dark:from-indigo-500/10 dark:to-purple-500/10 border border-indigo-500/10 dark:border-indigo-500/20"
            >
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-zinc-600 dark:text-zinc-400 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
