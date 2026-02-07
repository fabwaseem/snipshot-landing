import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://snipshot.app"),
  title: "Snipshot - Modern Screenshot Tool for Windows | Free & Open Source",
  description: "The best free screenshot tool for Windows. Capture, annotate, and beautify screenshots with a stunning glassmorphism UI. 90% smaller than Electron (~10MB) with native performance. Open source and free forever.",
  keywords: ["screenshot", "screen capture", "annotation tool", "Windows", "free", "open source", "lightweight", "Wails", "Go"],
  authors: [{ name: "fabwaseem", url: "https://github.com/fabwaseem" }],
  creator: "fabwaseem",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://snipshot.app",
    title: "Snipshot - Modern Screenshot Tool for Windows",
    description: "Capture, annotate, and beautify screenshots with a stunning glassmorphism UI. Free and open source.",
    siteName: "Snipshot",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Snipshot - Modern Screenshot Tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Snipshot - Modern Screenshot Tool for Windows",
    description: "Capture, annotate, and beautify screenshots with a stunning glassmorphism UI. Free and open source.",
    creator: "@fabwaseem",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/logo.png",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark')
                } else {
                  document.documentElement.classList.remove('dark')
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className={`${spaceGrotesk.variable} antialiased bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100`}>
        {children}
      </body>
    </html>
  );
}
