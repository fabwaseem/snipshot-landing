import AnimatedBackground from "./components/AnimatedBackground";
import AnnouncementBanner from "./components/AnnouncementBanner";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Testimonials from "./components/Testimonials";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Comparison from "./components/Comparison";
import KeyboardShortcuts from "./components/KeyboardShortcuts";
import FAQ from "./components/FAQ";
import Download from "./components/Download";
import Roadmap from "./components/Roadmap";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 antialiased">
      <AnimatedBackground />
      <AnnouncementBanner />
      <Header />
      <main className="overflow-hidden">
        <Hero />
        <Testimonials />
        <Features />
        <HowItWorks />
        <KeyboardShortcuts />
        <Comparison />
        <FAQ />
        <Download />
        <Roadmap />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
