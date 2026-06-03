"use client";

import styles from "@/components/ui/AnimatedButton.module.css";
import carouselStyles from "@/components/ui/CarouselButton.module.css";
import Link from "next/link";
import { useState, useRef } from "react";
import {
  ArrowLeft,
  Calendar,
  Layers,
  Shield,
  Zap,
  ArrowRight,
} from "lucide-react";
import type { Project } from "@/lib/data";
import { projects } from "@/lib/data";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface ProjectDetailClientProps {
  project: Project;
}

export function ProjectDetailClient({ project }: ProjectDetailClientProps) {
  // Find next project for the bottom transition card
  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  const containerRef = useRef<HTMLDivElement>(null);

  // Carousel State & Refs
  const carouselItems = project.carousel || [
    { type: "image" as const, url: project.heroImage }
  ];
  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
  };

  // 1. Entry Animation using GSAP
  useGSAP(() => {
    if (!containerRef.current) return;
    
    gsap.fromTo(
      containerRef.current.querySelectorAll(".animate-fade-in"),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
      }
    );
  }, { scope: containerRef });

  // 2. Carousel Slide Transition Animation using GSAP
  useGSAP(() => {
    if (!carouselRef.current) return;
    const slides = carouselRef.current.querySelectorAll(".carousel-slide");
    if (!slides.length) return;

    slides.forEach((slide, idx) => {
      if (idx === currentSlide) {
        gsap.killTweensOf(slide);
        gsap.fromTo(
          slide,
          { opacity: 0, scale: 1.04, filter: "blur(6px)" },
          {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.7,
            ease: "power2.out",
            zIndex: 10,
            pointerEvents: "auto",
          }
        );
      } else {
        gsap.killTweensOf(slide);
        gsap.to(slide, {
          opacity: 0,
          scale: 0.96,
          filter: "blur(3px)",
          duration: 0.7,
          ease: "power2.out",
          zIndex: 1,
          pointerEvents: "none",
        });
      }
    });
  }, [currentSlide]);

  return (
    <main ref={containerRef} className="min-h-screen bg-background text-foreground overflow-hidden selection:bg-primary selection:text-primary-foreground">
      {/* Fixed Back Button */}
      <div className="fixed top-6 left-6 z-50">
        <Link
          href="/#proyectos"
          className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-background/80 backdrop-blur-md border border-border/50 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all duration-300 shadow-lg shadow-black/5"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
          Volver a Proyectos
        </Link>
      </div>

      {/* Hero Section (Carousel) - Ivory Background with infinite scrolling animation */}
      <section className="relative pt-32 pb-40 sm:pb-52 md:pb-64 lg:pb-72 overflow-hidden bg-[#F4F3EF] carousel-bg-scrolling">
        {/* Background ambient light */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[450px] rounded-full bg-primary/5 blur-[130px] pointer-events-none -z-10" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          {/* Year & Category badge */}
          <div className="animate-fade-in flex items-center gap-3 mb-6 opacity-0">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/80 border border-border/40 text-[10px] sm:text-xs font-bold tracking-widest text-primary uppercase">
              <Calendar className="w-3.5 h-3.5" />
              {project.year}
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[10px] sm:text-xs font-bold tracking-widest text-primary uppercase">
              {project.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="animate-fade-in text-4xl sm:text-6xl md:text-8xl font-antonio font-bold tracking-tighter uppercase leading-[0.95] mb-6 text-foreground opacity-0">
            {project.title}
          </h1>

          {/* Short description */}
          <p className="animate-fade-in text-lg sm:text-2xl text-muted-foreground max-w-3xl leading-relaxed mb-10 opacity-0">
            {project.description}
          </p>

          {/* Demo Button — only for juego-millonario */}
          {project.id === "juego-millonario" && (
            <div className="animate-fade-in mb-10 opacity-0">
              <a
                href="https://quien-quiere-ser-millonario-bydiego.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-primary text-primary-foreground text-sm font-bold tracking-wide uppercase shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                Probar Demo en Vivo
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          )}

          {/* Fluid GSAP Carousel Wrapper */}
          <div className="relative w-full">
            {/* Fluid GSAP Carousel */}
            <div
              ref={carouselRef}
              className="animate-fade-in relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-card border border-border shadow-[0_20px_40px_rgba(0,0,0,0.03)] group opacity-0"
            >
              {/* Slides */}
              <div className="absolute inset-0 w-full h-full">
                {carouselItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="carousel-slide absolute inset-0 w-full h-full opacity-0 pointer-events-none"
                  >
                    {item.type === "video" ? (
                      <video
                        src={item.url}
                        className="w-full h-full object-cover"
                        autoPlay
                        loop
                        muted
                        playsInline
                      />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.url}
                        alt={`${project.title} slide ${idx + 1}`}
                        className="w-full h-full object-cover select-none pointer-events-none"
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Elegant glass edge glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#F4F3EF]/80 via-transparent to-transparent opacity-80 pointer-events-none z-10" />
              <div className="absolute inset-0 border border-border rounded-2xl pointer-events-none z-20" />
            </div>

            {/* Carousel Controls (outside overflow-hidden) */}
            {carouselItems.length > 1 && (
              <>
                {/* Arrow Navigation: Left Button */}
                <div className="absolute -left-4 sm:-left-8 md:-left-16 top-1/2 -translate-y-1/2 z-30">
                  <button
                    onClick={handlePrev}
                    className={`${carouselStyles.boxButton}`}
                    aria-label="Previous slide"
                  >
                    <div className={carouselStyles.button}>
                      <ArrowLeft className="w-5 h-5" />
                    </div>
                  </button>
                </div>

                {/* Arrow Navigation: Right Button */}
                <div className="absolute -right-4 sm:-right-8 md:-right-16 top-1/2 -translate-y-1/2 z-30">
                  <button
                    onClick={handleNext}
                    className={`${carouselStyles.boxButton}`}
                    aria-label="Next slide"
                  >
                    <div className={carouselStyles.button}>
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </button>
                </div>

                {/* Progress Indicators */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 bg-background/55 backdrop-blur-md border border-foreground/10 px-3.5 py-2.5 rounded-full shadow-md">
                  {carouselItems.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                        idx === currentSlide
                          ? "w-6 bg-primary"
                          : "w-1.5 bg-foreground/35 hover:bg-foreground/60"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Wave Curved Transition Divider filled with Rich Mahogany (#733E24) */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none z-20" style={{ marginBottom: '-1px' }}>
          <svg
            viewBox="0 0 1440 200"
            className="relative block w-full h-[60px] sm:h-[100px] md:h-[160px] lg:h-[200px] text-[#733E24] fill-current"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M0,30 C200,100 450,160 700,100 C950,40 1150,10 1440,80 L1440,200 L0,200 Z" />
          </svg>
        </div>
      </section>

      {/* Main Content Layout (Info Section) - Sophisticated Mahogany Background */}
      <section className="relative pt-24 sm:pt-32 pb-24 sm:pb-32 bg-[#733E24] text-[#F2F0EF] transition-colors duration-500">


        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 relative z-30">
          {/* Main Column (2/3) */}
          <div className="lg:col-span-2 space-y-16">
            
            {/* Problem Statement Card */}
            <div className="space-y-6 group">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-red-500/10 border border-red-500/20 rounded-xl">
                  <Shield className="w-5 h-5 text-red-400" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-antonio font-bold uppercase tracking-tight text-[#F4F3EF]">
                  El Problema de Negocio
                </h2>
              </div>
              <div className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-[#5E3019]/65 backdrop-blur-sm relative overflow-hidden transition-all duration-300 group-hover:border-red-500/30 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
                <div className="absolute top-0 left-0 w-[2px] h-full bg-red-500/60" />
                <p className="text-base sm:text-lg text-[#F2F0EF]/85 leading-relaxed">
                  {project.problem}
                </p>
              </div>
            </div>

            {/* Engineering Solution Card */}
            <div className="space-y-6 group">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#F2F0EF]/10 border border-[#F2F0EF]/20 rounded-xl">
                  <Zap className="w-5 h-5 text-[#F2F0EF]" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-antonio font-bold uppercase tracking-tight text-[#F2F0EF]">
                  La Solución de Ingeniería
                </h2>
              </div>
              <div className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-[#5E3019]/65 backdrop-blur-sm relative overflow-hidden transition-all duration-300 group-hover:border-white/20 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
                <div className="absolute top-0 left-0 w-[2px] h-full bg-primary-foreground" />
                <p className="text-base sm:text-lg text-[#F2F0EF]/85 leading-relaxed mb-6">
                  {project.solution}
                </p>
                <div className="h-px bg-white/10 my-6" />
                <p className="text-base text-[#F2F0EF]/70 leading-relaxed">
                  {project.longDescription}
                </p>
              </div>
            </div>

            {/* Technology Stack Grid */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                  <Layers className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-antonio font-bold uppercase tracking-tight text-[#F2F0EF]">
                  Arquitectura & Tecnologías
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.tags.map((tag) => (
                  <div
                    key={tag}
                    className="group p-5 border border-white/10 rounded-xl bg-[#5E3019]/65 hover:border-[#F2F0EF]/30 transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.05)]"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#F2F0EF] shadow-[0_0_8px_rgba(242,240,239,0.35)] group-hover:scale-125 transition-transform duration-300" />
                      <div>
                        <span className="text-sm font-bold text-[#F2F0EF] tracking-wide block">
                          {tag}
                        </span>
                        <span className="text-[10px] text-[#F2F0EF]/50 tracking-wider uppercase">
                          Tecnología Core
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Column (1/3) */}
          <div className="lg:col-span-1">
            <div className="p-6 sm:p-8 border border-white/10 rounded-2xl bg-[#5E3019]/65 space-y-6 lg:sticky lg:top-28 transition-all duration-300 hover:border-white/20 shadow-[0_20px_40px_rgba(0,0,0,0.05)]">
              <h3 className="text-sm font-antonio font-bold uppercase tracking-widest text-[#F2F0EF]/60 pb-2 border-b border-white/10">
                Ficha Técnica
              </h3>

              <div className="space-y-5">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold tracking-widest text-[#F2F0EF]/50 uppercase">
                    Año del Proyecto
                  </span>
                  <p className="text-sm font-bold text-[#F2F0EF] font-mono">
                    {project.year}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold tracking-widest text-[#F2F0EF]/50 uppercase">
                    Categoría
                  </span>
                  <p className="text-sm font-bold text-[#F2F0EF]">
                    {project.category}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold tracking-widest text-[#F2F0EF]/50 uppercase">
                    Stack Principal
                  </span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-[#245F73] border border-white/10 text-[10px] font-bold text-[#F2F0EF]/75 px-2.5 py-0.5 rounded-full hover:border-[#F2F0EF]/30 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold tracking-widest text-[#F2F0EF]/50 uppercase">
                    Licencia / Tipo
                  </span>
                  <p className="text-sm font-bold text-[#F2F0EF]">
                    Código Abierto (MIT)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Navigation Section - Dark background for styling continuity */}
      <section className="pb-32 bg-[#733E24] text-[#F2F0EF] relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="h-px bg-white/10 mb-16" />

          {/* Next Case Study Link Card */}
          <div className="group relative rounded-3xl overflow-hidden border border-white/10 bg-[#5E3019]/65 p-8 sm:p-12 hover:border-white/20 transition-all duration-500 shadow-[0_20px_40px_rgba(0,0,0,0.05)]">
            {/* Ambient Background Grid or Light */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#F2F0EF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <span className="text-[10px] sm:text-xs font-bold tracking-widest text-[#F2F0EF]/60 uppercase">
                  Siguiente Caso de Estudio
                </span>
                <h3 className="text-3xl sm:text-5xl font-antonio font-bold tracking-tight text-[#F2F0EF] uppercase group-hover:text-white transition-colors">
                  {nextProject.title}
                </h3>
                <p className="text-base text-[#F2F0EF]/70 leading-relaxed">
                  {nextProject.description}
                </p>
              </div>

              <div className="flex-shrink-0">
                <Link
                  href={`/projects/${nextProject.id}`}
                  className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#F2F0EF] text-[#1C1B1A] group-hover:scale-110 shadow-lg shadow-white/5 transition-all duration-300"
                >
                  <ArrowRight className="w-6 h-6 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-4">
            <Link
              href="/#proyectos"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 bg-white/5 text-sm font-semibold text-[#F4F3EF]/80 hover:text-white hover:border-white/30 transition-all duration-300"
            >
              <ArrowLeft className="w-4 h-4" />
              Todos los proyectos
            </Link>
            <Link
              href="/#footer"
              className={`${styles.animatedButton} ${styles.darkButton}`}
            >
              <svg
                viewBox="0 0 24 24"
                className={styles.arr2}
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
              </svg>
              <span className={styles.text}>Hablemos de tu Proyecto</span>
              <span className={styles.circle} />
              <svg
                viewBox="0 0 24 24"
                className={styles.arr1}
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
