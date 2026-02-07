"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  Github, 
  Twitter, 
  ExternalLink, 
  Heart, 
  ArrowUp,
  Mail,
  Star
} from "lucide-react";

interface FooterLink {
  name: string;
  href: string;
  external?: boolean;
}

const footerLinks: Record<string, FooterLink[]> = {
  Product: [
    { name: "Features", href: "#features" },
    { name: "How it Works", href: "#how-it-works" },
    { name: "Comparison", href: "#comparison" },
    { name: "Download", href: "#download" },
  ],
  Resources: [
    { name: "Documentation", href: "https://github.com/fabwaseem/snipshot#readme", external: true },
    { name: "Changelog", href: "https://github.com/fabwaseem/snipshot/releases", external: true },
    { name: "Roadmap", href: "#roadmap" },
    { name: "FAQ", href: "#faq" },
  ],
  Community: [
    { name: "GitHub", href: "https://github.com/fabwaseem/snipshot", external: true },
    { name: "Discussions", href: "https://github.com/fabwaseem/snipshot/discussions", external: true },
    { name: "Report Issue", href: "https://github.com/fabwaseem/snipshot/issues", external: true },
    { name: "Contribute", href: "https://github.com/fabwaseem/snipshot/blob/main/CONTRIBUTING.md", external: true },
  ],
  Legal: [
    { name: "License (MIT)", href: "https://github.com/fabwaseem/snipshot/blob/main/LICENSE", external: true },
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
  ],
};

const socialLinks = [
  { name: "GitHub", icon: Github, href: "https://github.com/fabwaseem/snipshot" },
  { name: "Twitter", icon: Twitter, href: "https://twitter.com/fabwaseem" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-zinc-950 text-zinc-400 border-t border-zinc-800 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px] opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12">
            {/* Brand Column */}
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-6 group">
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <Image
                    src="/logo.png"
                    alt="Snipshot Logo"
                    width={44}
                    height={44}
                    className="w-11 h-11 rounded-xl shadow-lg"
                  />
                </motion.div>
                <div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    Snipshot
                  </span>
                  <div className="text-xs text-zinc-500">Screenshot Tool</div>
                </div>
              </Link>
              
              <p className="text-zinc-400 mb-6 max-w-xs leading-relaxed">
                A modern, lightweight screenshot tool with powerful annotation features and a beautiful UI.
              </p>

              {/* Social Links */}
              <div className="flex items-center gap-3 mb-6">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-xl bg-zinc-800 hover:bg-indigo-500/20 border border-zinc-700 hover:border-indigo-500/50 flex items-center justify-center text-zinc-400 hover:text-indigo-400 transition-all"
                    aria-label={social.name}
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </div>

              {/* GitHub Stars */}
              <a
                href="https://github.com/fabwaseem/snipshot"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-800/50 hover:bg-zinc-800 rounded-lg border border-zinc-700 hover:border-zinc-600 transition-all group"
              >
                <Star size={16} className="text-amber-400" />
                <span className="text-sm text-zinc-300">Star on GitHub</span>
                <span className="text-xs px-2 py-0.5 bg-zinc-700 rounded-full text-zinc-400 group-hover:bg-amber-500/20 group-hover:text-amber-400 transition-colors">
                  1.2k
                </span>
              </a>
            </div>

            {/* Links Columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
                  {category}
                </h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-1.5 text-zinc-400 hover:text-indigo-400 transition-colors group text-sm"
                      >
                        <span>{link.name}</span>
                        {link.external && (
                          <ExternalLink
                            size={12}
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                          />
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Signup (Compact) */}
        <div className="py-8 border-t border-zinc-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                <Mail size={18} className="text-indigo-400" />
              </div>
              <div>
                <div className="text-white font-medium">Stay updated</div>
                <div className="text-sm text-zinc-500">Get notified about new features</div>
              </div>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-2.5 bg-zinc-800/50 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium transition-colors"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-zinc-800/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <span>&copy; {new Date().getFullYear()} Snipshot.</span>
            <span>Open source under MIT License.</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-sm text-zinc-500">
              Made with{" "}
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart size={14} className="text-red-500 fill-red-500" />
              </motion.span>{" "}
              by{" "}
              <a
                href="https://github.com/fabwaseem"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
              >
                fabwaseem
              </a>
            </span>

            {/* Back to Top */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-xl bg-zinc-800 hover:bg-indigo-500/20 border border-zinc-700 hover:border-indigo-500/50 flex items-center justify-center text-zinc-400 hover:text-indigo-400 transition-all"
              aria-label="Back to top"
            >
              <ArrowUp size={18} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
