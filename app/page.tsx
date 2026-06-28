import { Suspense } from "react";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Portfolio from "@/components/Portfolio";
import Education from "@/components/Education";
import MediumFeed from "@/components/MediumFeed";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingParticles from "@/components/FloatingParticles";
import GameWorldOverlay from "@/components/WalkingCharacters";

function MediumFeedLoading() {
  return (
    <section className="py-20 px-4 bg-slate-950">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-rpg text-yellow-400 mb-12 text-glow-yellow">
          &gt; SCHOLAR JOURNALS
        </h2>
        <div className="text-slate-500 font-mono animate-pulse py-12 border border-dashed border-slate-700">
          Loading archives...
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <FloatingParticles />
      <GameWorldOverlay />
      <Hero />
      <About />
      <Portfolio />
      <Education />
      <Suspense fallback={<MediumFeedLoading />}>
        <MediumFeed />
      </Suspense>
      <Contact />
      <Footer />
    </main>
  );
}
