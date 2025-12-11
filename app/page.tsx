import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Download from "./components/Download";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 antialiased">
      <Header />
      <main className="overflow-hidden">
        <Hero />
        <Features />
        <Download />
      </main>
      <Footer />
    </div>
  );
}
