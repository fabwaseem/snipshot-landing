"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X, Sparkles, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function AnnouncementBanner() {
  const [isVisible, setIsVisible] = useState(true);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHidden(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <>
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: hidden ? -60 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed top-0 left-0 right-0 overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 animate-gradient-x z-50"
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMiIvPjwvZz48L3N2Zz4=')] opacity-30" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-3 text-sm">
            <div className="flex items-center gap-3 flex-wrap justify-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white font-semibold text-xs uppercase tracking-wide">
                <Sparkles size={14} className="animate-pulse" />
                New Release
              </span>
              <span className="text-white/90 font-medium">
                Snipshot v2.0 is here with AI-powered features!
              </span>
              <Link
                href="https://github.com/fabwaseem/snipshot/releases"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white font-semibold hover:text-white/80 transition-colors group"
              >
                Learn more
                <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
            <button
              onClick={() => setIsVisible(false)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-all"
              aria-label="Dismiss announcement"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      </motion.div>
      {/* Spacer for fixed banner */}
      <div className="h-[46px]" />
    </>
  );
}
