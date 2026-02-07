"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  Download, 
  Github, 
  Sparkles, 
  Zap, 
  Play,
  ArrowRight,
  Star,
  Users,
  Clock,
  Shield
} from "lucide-react";
import { useRef, useState, useEffect } from "react";

const stats = [
  { 
    icon: Zap,
    value: "90%", 
    label: "Smaller",
    description: "vs Electron apps",
    gradient: "from-amber-500 to-orange-500"
  },
  { 
    icon: Clock,
    value: "~10MB", 
    label: "Size",
    description: "Lightweight package",
    gradient: "from-emerald-500 to-teal-500"
  },
  { 
    icon: Shield,
    value: "Native", 
    label: "Performance",
    description: "Built with Go",
    gradient: "from-indigo-500 to-purple-500"
  },
  { 
    icon: Star,
    value: "4.9", 
    label: "Rating",
    description: "User satisfaction",
    gradient: "from-pink-500 to-rose-500"
  },
];

const floatingElements = [
  { icon: "🎨", x: "10%", y: "20%", delay: 0, duration: 6 },
  { icon: "✨", x: "85%", y: "15%", delay: 1, duration: 7 },
  { icon: "📸", x: "75%", y: "70%", delay: 2, duration: 5 },
  { icon: "🖼️", x: "15%", y: "75%", delay: 0.5, duration: 8 },
  { icon: "💎", x: "90%", y: "45%", delay: 1.5, duration: 6 },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      setMousePosition({
        x: (clientX / innerWidth - 0.5) * 20,
        y: (clientY / innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen pt-32 pb-20 sm:pt-40 sm:pb-28 lg:pt-48 lg:pb-36 overflow-hidden"
    >
      {/* Floating Elements */}
      {floatingElements.map((element, index) => (
        <motion.div
          key={index}
          className="absolute text-4xl pointer-events-none hidden lg:block"
          style={{ left: element.x, top: element.y }}
          animate={{
            y: [-20, 20, -20],
            rotate: [-10, 10, -10],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: element.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: element.delay,
          }}
        >
          {element.icon}
        </motion.div>
      ))}

      <motion.div 
        style={{ y, opacity, scale }}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-16 items-center">
          {/* Content */}
          <div className="text-center space-y-8 max-w-5xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 backdrop-blur-xl rounded-full border border-indigo-500/20"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Open Source & Free Forever
              </span>
              <Sparkles size={16} className="text-indigo-500" />
            </motion.div>

            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight">
                <span className="text-zinc-900 dark:text-white">
                  Screenshot Tool
                </span>
                <br />
                <span className="relative">
                  <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent animate-gradient-x bg-[length:200%_auto]">
                    Reimagined
                  </span>
                  <motion.svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 300 12"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                  >
                    <motion.path
                      d="M2 8C50 2 100 2 150 8C200 14 250 6 298 4"
                      stroke="url(#gradient)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0" y1="0" x2="300" y2="0">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="50%" stopColor="#a855f7" />
                        <stop offset="100%" stopColor="#6366f1" />
                      </linearGradient>
                    </defs>
                  </motion.svg>
                </span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl sm:text-2xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed"
            >
              Capture, annotate, and beautify screenshots in seconds. 
              Featuring a stunning{" "}
              <span className="text-indigo-600 dark:text-indigo-400 font-medium">
                glassmorphism UI
              </span>
              , powerful editing tools, and{" "}
              <span className="text-purple-600 dark:text-purple-400 font-medium">
                native performance
              </span>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
            >
              <Link
                href="#download"
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-semibold text-lg text-white overflow-hidden shadow-2xl shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-shadow"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-[length:200%_100%] animate-gradient-x" />
                <motion.div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `radial-gradient(circle at ${50 + mousePosition.x}% ${50 + mousePosition.y}%, rgba(255,255,255,0.2) 0%, transparent 50%)`,
                  }}
                />
                <Download size={22} className="relative" />
                <span className="relative">Download for Windows</span>
                <ArrowRight size={18} className="relative group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                href="https://github.com/fabwaseem/snipshot"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white rounded-2xl border-2 border-zinc-200 dark:border-zinc-700 hover:border-indigo-500 dark:hover:border-indigo-500 transition-all font-semibold text-lg shadow-xl hover:shadow-2xl"
              >
                <Github size={22} />
                <span>View on GitHub</span>
                <motion.div
                  className="flex items-center gap-1 px-2.5 py-1 bg-amber-100 dark:bg-amber-500/20 rounded-full"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Star size={14} className="text-amber-500 fill-amber-500" />
                  <span className="text-xs font-bold text-amber-600 dark:text-amber-400">1.2k</span>
                </motion.div>
              </Link>
            </motion.div>

            {/* Social Proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-6 pt-6"
            >
              <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 border-2 border-white dark:border-zinc-900 flex items-center justify-center text-white text-xs font-medium"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <span className="font-medium">10,000+ developers trust Snipshot</span>
              </div>
              <div className="hidden sm:flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={18} className="text-amber-400 fill-amber-400" />
                ))}
                <span className="ml-2 text-sm text-zinc-500 dark:text-zinc-400 font-medium">
                  4.9/5 from 500+ reviews
                </span>
              </div>
            </motion.div>
          </div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-4xl"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="relative group p-6 rounded-2xl bg-white/80 dark:bg-zinc-800/50 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-700/50 shadow-xl hover:shadow-2xl transition-all"
              >
                <div className={`inline-flex p-2.5 rounded-xl bg-gradient-to-r ${stat.gradient} mb-3 shadow-lg`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-3xl font-bold text-zinc-900 dark:text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                  {stat.label}
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-500 mt-1">
                  {stat.description}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Image Preview with 3D Effect */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="relative w-full max-w-6xl group perspective-1000"
            style={{
              transform: `rotateX(${mousePosition.y * 0.1}deg) rotateY(${mousePosition.x * 0.1}deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Glow Effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-[2rem] opacity-20 group-hover:opacity-30 blur-2xl transition-opacity" />
            
            {/* Browser Frame */}
            <div className="relative rounded-2xl lg:rounded-3xl overflow-hidden border border-zinc-200/50 dark:border-zinc-700/50 shadow-2xl bg-zinc-100 dark:bg-zinc-900">
              {/* Browser Chrome */}
              <div className="flex items-center gap-2 px-4 py-3 bg-zinc-200/80 dark:bg-zinc-800/80 border-b border-zinc-300/50 dark:border-zinc-700/50">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="flex-1 ml-4">
                  <div className="max-w-md mx-auto px-4 py-1.5 bg-white/50 dark:bg-zinc-700/50 rounded-lg text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                    snipshot.app
                  </div>
                </div>
              </div>
              
              {/* Screenshot */}
              <div className="relative aspect-[16/10]">
                <Image
                  src="/demo.png"
                  alt="Snipshot Application Preview"
                  fill
                  priority
                  className="object-cover"
                />
                
                {/* Play Button Overlay */}
                <motion.div 
                  className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-colors cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div
                    className="hidden group-hover:flex items-center justify-center w-20 h-20 rounded-full bg-white/90 dark:bg-zinc-800/90 shadow-2xl backdrop-blur-xl"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                  >
                    <Play size={32} className="text-indigo-600 ml-1" fill="currentColor" />
                  </motion.div>
                </motion.div>
              </div>
            </div>

            {/* Floating Feature Badges */}
            <motion.div
              className="absolute -left-4 top-1/4 hidden lg:block"
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="px-4 py-2 bg-white dark:bg-zinc-800 rounded-xl shadow-xl border border-zinc-200 dark:border-zinc-700 flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center">
                  <Zap size={16} className="text-white" />
                </div>
                <div>
                  <div className="text-xs font-bold text-zinc-900 dark:text-white">Lightning Fast</div>
                  <div className="text-[10px] text-zinc-500">Native Performance</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -right-4 top-1/3 hidden lg:block"
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <div className="px-4 py-2 bg-white dark:bg-zinc-800 rounded-xl shadow-xl border border-zinc-200 dark:border-zinc-700 flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
                  <Sparkles size={16} className="text-white" />
                </div>
                <div>
                  <div className="text-xs font-bold text-zinc-900 dark:text-white">Beautiful UI</div>
                  <div className="text-[10px] text-zinc-500">Glassmorphism Design</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -right-2 bottom-1/4 hidden lg:block"
              animate={{ y: [-5, 15, -5] }}
              transition={{ duration: 6, repeat: Infinity }}
            >
              <div className="px-4 py-2 bg-white dark:bg-zinc-800 rounded-xl shadow-xl border border-zinc-200 dark:border-zinc-700 flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center">
                  <Users size={16} className="text-white" />
                </div>
                <div>
                  <div className="text-xs font-bold text-zinc-900 dark:text-white">Open Source</div>
                  <div className="text-[10px] text-zinc-500">Community Driven</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-zinc-300 dark:border-zinc-700 flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-indigo-500"
            animate={{ y: [0, 12, 0], opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
