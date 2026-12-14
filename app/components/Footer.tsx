import Link from "next/link";
import Image from "next/image";
import { Github, ExternalLink } from "lucide-react";

const footerLinks = {
  Product: [
    { name: "Features", href: "#features" },
    { name: "Download", href: "#download" },
  ],
  Resources: [
    {
      name: "GitHub",
      href: "https://github.com/fabwaseem/snipshot-v2",
      external: true,
    },
    {
      name: "Documentation",
      href: "https://github.com/fabwaseem/snipshot-v2#readme",
      external: true,
    },
    {
      name: "Issues",
      href: "https://github.com/fabwaseem/snipshot-v2/issues",
      external: true,
    },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-zinc-900 via-zinc-950 to-black text-zinc-400 border-t border-zinc-800">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-3 mb-6 group">
              <div className="relative">
                <Image
                  src="/logo.png"
                  alt="Snipshot Logo"
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-xl shadow-lg group-hover:shadow-xl transition-shadow"
                />
                <div className="absolute inset-0 rounded-xl bg-indigo-500 opacity-0 group-hover:opacity-20 transition-opacity"></div>
              </div>
              <span className="text-2xl font-bold text-indigo-400">
                Snipshot
              </span>
            </Link>
            <p className="text-zinc-400 mb-6 max-w-md leading-relaxed">
              A lightweight, feature-rich screenshot application. Capture,
              annotate, and export screenshots with a beautiful glassmorphism
              UI.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/fabwaseem/snipshot-v2"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-all border border-white/10 hover:border-white/20"
              >
                <Github size={20} />
                <span className="font-medium">View on GitHub</span>
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-bold text-lg mb-5">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      target={
                        link?.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        link?.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="flex items-center space-x-1.5 text-zinc-400 hover:text-indigo-400 transition-colors group"
                    >
                      <span>{link.name}</span>
                      {link?.href.startsWith("http") && (
                        <ExternalLink
                          size={14}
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

        {/* Bottom Bar */}
        <div className="border-t border-zinc-800/50 pt-10 mt-12 flex flex-col md:flex-row justify-between items-center">
          <p className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} Snipshot. Open source and free to use.
          </p>
          <p className="text-zinc-500 text-sm mt-4 md:mt-0">
            Made with ❤️ by{" "}
            <a
              href="https://fabwaseem.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
            >
              Waseem Anjum
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
