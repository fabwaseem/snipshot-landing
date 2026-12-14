"use client";

import Image from "next/image";
import Link from "next/link";
import { Github, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl shadow-lg border-b border-zinc-200/50 dark:border-zinc-800/50"
          : "bg-white/80 dark:bg-zinc-900/80 backdrop-blur-lg border-b border-zinc-200/30 dark:border-zinc-800/30"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-3 group transition-transform hover:scale-105"
          >
            <div className="relative">
              <Image
                src="/logo.png"
                alt="Snipshot Logo"
                width={36}
                height={36}
                className="w-9 h-9 rounded-xl shadow-lg group-hover:shadow-xl transition-shadow"
              />
              <div className="absolute inset-0 rounded-xl bg-indigo-500 opacity-0 group-hover:opacity-20 transition-opacity"></div>
            </div>
            <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
              Snipshot
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <Link
              href="#features"
              className="px-4 py-2 rounded-lg text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all font-medium"
            >
              Features
            </Link>
            <Link
              href="#download"
              className="px-4 py-2 rounded-lg text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all font-medium"
            >
              Download
            </Link>
            <Link
              href="https://github.com/fabwaseem/snipshot-v2"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg flex items-center space-x-2 text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all font-medium"
            >
              <Github size={18} />
              <span>GitHub</span>
            </Link>
            <Link
              href="#download"
              className="ml-2 px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all font-semibold shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-6 space-y-2 animate-in slide-in-from-top-2">
            <Link
              href="#features"
              className="block px-4 py-3 rounded-lg text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Features
            </Link>
            <Link
              href="#download"
              className="block px-4 py-3 rounded-lg text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Download
            </Link>
            <Link
              href="https://github.com/fabwaseem/snipshot-v2"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-4 py-3 rounded-lg text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Github size={18} />
              <span>GitHub</span>
            </Link>
            <Link
              href="#download"
              className="block mt-2 px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all font-semibold text-center shadow-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Started
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
