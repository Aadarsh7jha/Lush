import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { GlobalInteractions } from "@/components/interactions/GlobalInteractions";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Work } from "@/components/sections/Work";
import { Approach } from "@/components/sections/Approach";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-paper">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-2.5 focus:text-[11px] focus:font-medium focus:tracking-[0.08em] focus:text-[#08090B]"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <Services />
        <Work />
        <Approach />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
      <SmoothScroll />
      <GlobalInteractions />
    </div>
  );
}
