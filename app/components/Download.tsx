"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Download as DownloadIcon,
  Package,
  FileArchive,
  CheckCircle,
  Monitor,
  Shield,
  Zap,
  HardDrive,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  Apple,
  Terminal,
} from "lucide-react";

const downloads = [
  {
    name: "Installer",
    description: "Recommended for most users. Easy setup with automatic updates and Start Menu integration.",
    icon: Package,
    filename: "snipshot-amd64-installer.exe",
    size: "~15 MB",
    recommended: true,
    features: ["Auto-updates", "Start Menu", "Uninstaller included"],
  },
  {
    name: "Portable",
    description: "No installation required. Perfect for USB drives or restricted environments.",
    icon: FileArchive,
    filename: "snipshot.exe",
    size: "~10 MB",
    recommended: false,
    features: ["No install needed", "Portable config", "Run anywhere"],
  },
];

const systemRequirements = [
  { icon: Monitor, label: "Windows 10/11", description: "64-bit required" },
  { icon: HardDrive, label: "50 MB", description: "Free disk space" },
  { icon: Zap, label: "2 GB RAM", description: "Minimum recommended" },
];

const upcomingPlatforms = [
  { name: "macOS", icon: Apple, status: "Coming Soon" },
  { name: "Linux", icon: Terminal, status: "Planned" },
];

export default function Download() {
  const [copied, setCopied] = useState<string | null>(null);
  const [isWindows, setIsWindows] = useState(true);
  const [downloadStarted, setDownloadStarted] = useState<string | null>(null);

  useEffect(() => {
    // Detect operating system
    const userAgent = navigator.userAgent.toLowerCase();
    setIsWindows(userAgent.includes("windows"));
  }, []);

  const getDownloadUrl = (filename: string) => {
    return `https://github.com/fabwaseem/snipshot/releases/latest/download/${filename}`;
  };

  const handleDownload = (filename: string, name: string) => {
    setDownloadStarted(name);
    window.open(getDownloadUrl(filename), "_blank");
    setTimeout(() => setDownloadStarted(null), 3000);
  };

  const copyToClipboard = (text: string, name: string) => {
    navigator.clipboard.writeText(text);
    setCopied(name);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section
      id="download"
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-zinc-50 to-white dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-100 dark:bg-emerald-900/30 rounded-full text-emerald-700 dark:text-emerald-300 text-sm font-semibold mb-6 border border-emerald-200 dark:border-emerald-800">
            <Shield size={16} />
            <span>100% Free & Open Source</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-white mb-6 tracking-tight">
            Download{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Snipshot
            </span>
          </h2>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Choose the version that works best for your workflow. Both include all features.
          </p>

          {/* Platform Detection Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-full text-sm"
          >
            <Monitor size={16} className={isWindows ? "text-emerald-500" : "text-amber-500"} />
            <span className="text-zinc-700 dark:text-zinc-300">
              {isWindows 
                ? "Windows detected - You're all set!" 
                : "Snipshot is currently Windows-only. Other platforms coming soon!"}
            </span>
          </motion.div>
        </motion.div>

        {/* Download Cards */}
        <div className="grid lg:grid-cols-2 gap-6 mb-16">
          {downloads.map((download, index) => (
            <motion.div
              key={download.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group relative p-8 rounded-3xl transition-all duration-500 ${
                download.recommended
                  ? "bg-gradient-to-b from-indigo-500/5 to-purple-500/5 dark:from-indigo-500/10 dark:to-purple-500/10 border-2 border-indigo-500/30 shadow-xl shadow-indigo-500/10"
                  : "bg-white dark:bg-zinc-800/50 border-2 border-zinc-200 dark:border-zinc-700 hover:border-indigo-500/50"
              }`}
            >
              {/* Recommended Badge */}
              {download.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="px-4 py-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full text-white text-sm font-semibold shadow-lg">
                    Recommended
                  </div>
                </div>
              )}

              <div className="flex items-start gap-5 mb-6">
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg ${
                    download.recommended
                      ? "bg-gradient-to-r from-indigo-500 to-purple-500"
                      : "bg-zinc-100 dark:bg-zinc-700"
                  }`}
                >
                  <download.icon className={`w-8 h-8 ${
                    download.recommended ? "text-white" : "text-zinc-600 dark:text-zinc-300"
                  }`} />
                </motion.div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-1">
                    {download.name}
                  </h3>
                  <div className="flex items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
                    <span className="font-medium">{download.size}</span>
                    <span>•</span>
                    <span>Windows 10/11</span>
                  </div>
                </div>
              </div>

              <p className="text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">
                {download.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-8">
                {download.features.map((feature) => (
                  <span
                    key={feature}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 dark:bg-zinc-700/50 rounded-full text-sm text-zinc-600 dark:text-zinc-300"
                  >
                    <CheckCircle size={14} className="text-emerald-500" />
                    {feature}
                  </span>
                ))}
              </div>

              {/* Download Button */}
              <motion.button
                onClick={() => handleDownload(download.filename, download.name)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-semibold text-lg transition-all ${
                  download.recommended
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30"
                    : "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:opacity-90"
                }`}
              >
                {downloadStarted === download.name ? (
                  <>
                    <CheckCircle size={22} />
                    <span>Download Started!</span>
                  </>
                ) : (
                  <>
                    <DownloadIcon size={22} />
                    <span>Download {download.name}</span>
                    <ArrowRight size={18} />
                  </>
                )}
              </motion.button>

              {/* Copy Link */}
              <button
                onClick={() => copyToClipboard(getDownloadUrl(download.filename), download.name)}
                className="mt-4 w-full flex items-center justify-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                {copied === download.name ? (
                  <>
                    <Check size={16} className="text-emerald-500" />
                    <span>Link copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} />
                    <span>Copy download link</span>
                  </>
                )}
              </button>
            </motion.div>
          ))}
        </div>

        {/* System Requirements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-6 text-center">
            System Requirements
          </h3>
          <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {systemRequirements.map((req, index) => (
              <motion.div
                key={req.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3 p-4 bg-white dark:bg-zinc-800/50 rounded-xl border border-zinc-200 dark:border-zinc-700"
              >
                <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-500/20 rounded-lg flex items-center justify-center">
                  <req.icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <div className="font-semibold text-zinc-900 dark:text-white text-sm">
                    {req.label}
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {req.description}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Coming Soon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">
            More Platforms Coming Soon
          </h3>
          <div className="flex justify-center gap-4">
            {upcomingPlatforms.map((platform) => (
              <div
                key={platform.name}
                className="flex items-center gap-2 px-4 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-full"
              >
                <platform.icon size={18} className="text-zinc-400" />
                <span className="text-sm text-zinc-600 dark:text-zinc-400">{platform.name}</span>
                <span className="text-xs px-2 py-0.5 bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 rounded-full font-medium">
                  {platform.status}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* GitHub Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/fabwaseem/snipshot/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors"
          >
            View all releases on GitHub
            <ExternalLink size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
