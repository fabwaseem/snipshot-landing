import Image from "next/image";
import Link from "next/link";
import { Download, Github, Sparkles, Zap, Lightbulb } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 lg:pt-48 lg:pb-36 bg-white dark:bg-zinc-950">
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-16 items-center">
          {/* Content */}
          <div className="text-center space-y-10 max-w-5xl">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-5 py-2.5 bg-indigo-100 dark:bg-indigo-900/30 backdrop-blur-md rounded-full text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 shadow-lg">
              <Sparkles size={18} className="text-indigo-600 dark:text-indigo-400" />
              <span className="font-medium">Open Source & Free Forever</span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-zinc-900 dark:text-zinc-100 leading-tight tracking-tight">
              Modern Screenshot Tool
              <br />
              <span className="text-indigo-600 dark:text-indigo-400">
                for Windows
              </span>
            </h1>

            {/* Description */}
            <p className="text-xl sm:text-2xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed font-light">
              A lightweight, feature-rich screenshot application. Capture,
              annotate, and export screenshots with a beautiful glassmorphism
              UI.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8 sm:gap-12 pt-4">
              <div className="bg-indigo-50 dark:bg-indigo-900/20 backdrop-blur-md rounded-2xl px-6 py-4 border border-indigo-200 dark:border-indigo-800 shadow-lg">
                <div className="flex items-center justify-center space-x-2 mb-1">
                  <Zap size={20} className="text-indigo-600 dark:text-indigo-400" />
                  <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">90%</div>
                </div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400 font-medium">
                  Smaller than Electron
                </div>
              </div>
              <div className="bg-indigo-50 dark:bg-indigo-900/20 backdrop-blur-md rounded-2xl px-6 py-4 border border-indigo-200 dark:border-indigo-800 shadow-lg">
                <div className="flex items-center justify-center space-x-2 mb-1">
                  <Lightbulb size={20} className="text-indigo-600 dark:text-indigo-400" />
                  <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">~10MB</div>
                </div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400 font-medium">
                  Download size
                </div>
              </div>
              <div className="bg-indigo-50 dark:bg-indigo-900/20 backdrop-blur-md rounded-2xl px-6 py-4 border border-indigo-200 dark:border-indigo-800 shadow-lg">
                <div className="flex items-center justify-center space-x-2 mb-1">
                  <Zap size={20} className="text-indigo-600 dark:text-indigo-400" />
                  <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Native</div>
                </div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400 font-medium">
                  Performance
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Link
                href="#download"
                className="group inline-flex items-center justify-center space-x-2 px-8 py-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all font-semibold text-lg shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95"
              >
                <Download size={22} />
                <span>Download Now</span>
              </Link>
              <Link
                href="https://github.com/fabwaseem/snipshot"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-xl border-2 border-zinc-300 dark:border-zinc-700 hover:border-indigo-600 dark:hover:border-indigo-400 transition-all font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
              >
                <Github size={22} />
                <span>View on GitHub</span>
              </Link>
            </div>
          </div>

          {/* Image Preview */}
          <div className="relative w-full max-w-5xl">
            <div className="relative rounded-3xl shadow-2xl overflow-hidden border-4 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
              <Image
                src="/demo.png"
                alt="Snipshot Application Preview"
                width={1200}
                height={800}
                priority
                className="w-full h-auto"
              />
            </div>
            {/* Subtle Glow Effect */}
            <div className="absolute -inset-4 bg-indigo-500/10 rounded-3xl opacity-50 blur-2xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
