"use client";

import { useEffect } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { About } from "@/components/sections/about";

export default function Home() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      // Wait for layout/animations to settle
      const timer = setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, []);
  return (
    <>
      {/* Navbar Global */}
      <Navbar />

      {/* Contenedor Principal */}
      <main className="flex-grow overflow-x-hidden">
        {/* Contenedor combinado de Hero y About para ScrollTrigger continuo */}
        <div id="hero-about-container" className="relative z-10">
          <video
            src="/video_fondo.webm"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none -z-50 opacity-100"
          />
          {/* Sección Inicio (Hero) */}
          <SectionWrapper id="hero">
            <Hero />
          </SectionWrapper>

          {/* Sección Sobre Mí */}
          <SectionWrapper id="about-section">
            <About />
          </SectionWrapper>
        </div>

        {/* Sección Proyectos — no SectionWrapper to avoid framer-motion conflicting with GSAP pin */}
        <Projects />
      </main>

      {/* Footer Global */}
      <Footer />
    </>
  );
}
