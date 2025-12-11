import Link from "next/link";
import Image from "next/image";
import { Home, ArrowLeft, AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* Logo */}
        <Link
          href="/"
          className="inline-flex items-center space-x-3 mb-8 group"
        >
          <div className="relative">
            <Image
              src="/logo.png"
              alt="Snipshot Logo"
              width={48}
              height={48}
              className="w-12 h-12 rounded-xl shadow-lg group-hover:shadow-xl transition-shadow"
            />
            <div className="absolute inset-0 rounded-xl bg-indigo-500 opacity-0 group-hover:opacity-20 transition-opacity"></div>
          </div>
          <span className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
            Snipshot
          </span>
        </Link>

        {/* Heading */}
        <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-zinc-900 dark:text-zinc-100 mb-4 tracking-tight">
          404
        </h1>

        <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
          Page Not Found
        </h2>

        <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8 max-w-md mx-auto leading-relaxed">
          The page you're looking for doesn't exist or has been moved. Let's get
          you back on track.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all font-semibold shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
          >
            <Home size={20} />
            <span>Go Home</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-xl border-2 border-zinc-300 dark:border-zinc-700 hover:border-indigo-600 dark:hover:border-indigo-400 transition-all font-semibold shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
          >
            <ArrowLeft size={20} />
            <span>Back</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
