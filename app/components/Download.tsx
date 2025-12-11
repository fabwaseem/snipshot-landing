"use client";

import {
  Download as DownloadIcon,
  Package,
  FileArchive,
  CheckCircle,
  Monitor,
} from "lucide-react";
import { useState } from "react";

const downloads = [
  {
    name: "Installer",
    description:
      "Recommended for most users. Easy setup with automatic updates.",
    icon: Package,
    filename: "snipshot-amd64-installer.exe",
    size: "~15 MB",
    extension: ".exe",
  },
  {
    name: "Portable",
    description: "No installation required. Run directly from any folder.",
    icon: FileArchive,
    filename: "snipshot.exe",
    size: "~10 MB",
    extension: ".exe",
  },
];

export default function Download() {
  const [copied, setCopied] = useState<string | null>(null);

  // Replace with actual download URLs when available
  const getDownloadUrl = (filename: string) => {
    // This would typically point to your GitHub releases
    return `https://github.com/fabwaseem/snipshot/releases/latest/download/${filename}`;
  };

  const handleDownload = (filename: string) => {
    window.open(getDownloadUrl(filename), "_blank");
  };

  const copyToClipboard = (text: string, name: string) => {
    navigator.clipboard.writeText(text);
    setCopied(name);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section
      id="download"
      className="relative py-32 bg-gradient-to-b from-white via-indigo-50/30 to-white dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-900 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 px-5 py-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full text-indigo-700 dark:text-indigo-300 text-sm font-semibold mb-6 border border-indigo-200 dark:border-indigo-800">
            <Monitor size={18} />
            <span>Windows 10/11</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 tracking-tight">
            Download Snipshot
          </h2>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Choose the version that works best for you. Both include all
            features.
          </p>
        </div>

        {/* Download Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          {downloads.map((download, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-white dark:bg-zinc-800/50 border-2 border-zinc-200 dark:border-zinc-700 hover:border-indigo-500 dark:hover:border-indigo-400 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
            >
              {/* Gradient Glow */}
              <div className="absolute inset-0 rounded-2xl bg-indigo-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300 blur-xl -z-10"></div>
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <download.icon className="w-7 h-7 text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                      {download.name}
                    </h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      {download.size}
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-zinc-600 dark:text-zinc-400 mb-6">
                {download.description}
              </p>
              <button
                onClick={() => handleDownload(download.filename)}
                className="w-full flex items-center justify-center space-x-2 px-6 py-3.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all font-semibold shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
              >
                <DownloadIcon size={20} />
                <span>Download {download.name}</span>
              </button>
              <button
                onClick={() =>
                  copyToClipboard(
                    getDownloadUrl(download.filename),
                    download.name
                  )
                }
                className="mt-3 w-full text-sm text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                {copied === download.name ? (
                  <span className="flex items-center justify-center space-x-2">
                    <CheckCircle size={16} />
                    <span>Copied!</span>
                  </span>
                ) : (
                  "Copy download link"
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="max-w-4xl mx-auto mt-16">
          <div className="bg-indigo-50/50 dark:bg-indigo-900/10 rounded-2xl p-8 border border-indigo-200/50 dark:border-indigo-800/50 shadow-xl">
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
              Installation Instructions
            </h3>
            <ul className="space-y-2 text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Installer:</strong> Run the installer and follow the
                  on-screen instructions. Snipshot will be added to your Start
                  Menu.
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Portable:</strong> Download and extract to any folder.
                  Run snipshot.exe directly - no installation needed.
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <span>
                  Both versions require Windows 10 or later. No additional
                  dependencies needed.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
