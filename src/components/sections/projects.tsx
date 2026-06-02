"use client"

import { useRef, useState, useEffect } from "react"
import Link from "next/link"
import { projects } from "@/lib/data"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger)

export function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useGSAP(
    () => {
      const progressBar = document.querySelector(".projects-progress-fill") as HTMLElement



      const mm = gsap.matchMedia()

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          isMobile: "(max-width: 1023px)",
        },
        (context) => {
          const { isDesktop } = context.conditions as { isDesktop: boolean }

          if (isDesktop) {
            const cards = gsap.utils.toArray<HTMLElement>(".project-card-desktop")
            if (!cards.length) return

            // Set all cards to initial stacked state
            cards.forEach((card, index) => {
              gsap.set(card, {
                opacity: index === 0 ? 1 : 0,
                scale: index === 0 ? 1 : 0.85,
                y: index === 0 ? 0 : 60,
                zIndex: cards.length - index,
              })
            })

            // Master timeline pinned to scroll
            const masterTl = gsap.timeline({
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: () => `+=${cards.length * 100}%`,
                pin: true,
                scrub: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  // Update active index based on scroll progress
                  const progress = self.progress
                  const newIndex = Math.min(
                    Math.floor(progress * cards.length),
                    cards.length - 1
                  )
                  setActiveIndex(newIndex)

                  // Update progress bar
                  if (progressBar) {
                    gsap.set(progressBar, {
                      scaleY: progress,
                    })
                  }
                },
              },
            })

            // Sequential card transitions
            cards.forEach((card, index) => {
              if (index < cards.length - 1) {
                const nextCard = cards[index + 1]

                // Current card: scale down, blur, fade out, and slide up
                masterTl.to(
                  card,
                  {
                    opacity: 0,
                    scale: 0.88,
                    y: -100,
                    filter: "blur(6px)",
                    duration: 1,
                    ease: "power2.inOut",
                  },
                  index * 1.5
                )

                // Next card: scale up, slide in from below, become visible
                masterTl.fromTo(
                  nextCard,
                  {
                    opacity: 0,
                    scale: 0.85,
                    y: 60,
                    filter: "blur(8px)",
                  },
                  {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    filter: "blur(0px)",
                    duration: 1,
                    ease: "power2.inOut",
                  },
                  index * 1.5 + 0.3
                )
              }
            })
          } else {
            const cards = gsap.utils.toArray<HTMLElement>(".project-card-mobile")
            if (!cards.length) return

            // Mobile: simple scroll-triggered staggered reveal
            cards.forEach((card, index) => {
              gsap.set(card, { opacity: 1, scale: 1, y: 0, position: "relative" })
              gsap.fromTo(
                card,
                {
                  y: 60,
                  opacity: 0,
                },
                {
                  y: 0,
                  opacity: 1,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: card,
                    start: "top 88%",
                    end: "top 55%",
                    scrub: 1,
                    invalidateOnRefresh: true,
                  },
                }
              )
            })
          }
        }
      )
    },
    { scope: sectionRef }
  )

  return (
    <section
      ref={sectionRef}
      id="proyectos"
      className="relative min-h-screen w-full overflow-visible lg:overflow-hidden bg-gradient-to-b from-[#F4F3EF] to-[#E8E7E3]"
    >
      {/* Ambient background effects */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10">
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] rounded-full bg-accent/5 blur-[100px]" />
      </div>

      <div className="relative w-full min-h-screen lg:h-screen flex flex-col">
        {/* Top Header Bar */}
        <div className="flex-shrink-0 pt-8 pb-6 px-6 sm:px-10 lg:px-16 flex items-end justify-between">
          <div>
            <span className="text-[10px] sm:text-xs font-semibold tracking-[0.25em] text-primary uppercase block mb-2">
              01 / TRABAJOS SELECCIONADOS
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-antonio font-bold tracking-tight uppercase leading-none">
              Proyectos
            </h2>
          </div>

          {/* Desktop: Project counter */}
          <div className="hidden lg:flex items-center gap-4 text-sm font-mono text-muted-foreground">
            <span className="text-3xl font-antonio font-bold text-foreground tabular-nums">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="text-muted-foreground/40">/</span>
            <span className="text-base tabular-nums">
              {String(projects.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Desktop: Scroll progress bar (left edge) */}
        <div className="hidden lg:block absolute left-6 top-1/2 -translate-y-1/2 w-[3px] h-[30vh] rounded-full bg-border/30 overflow-hidden z-30">
          <div className="projects-progress-fill absolute top-0 left-0 w-full h-full bg-primary rounded-full origin-top" style={{ transform: "scaleY(0)" }} />
        </div>

        {/* Card Stack Area */}
        <div
          ref={containerRef}
          className="flex-1 relative px-4 sm:px-8 lg:px-16 pb-6 flex items-center justify-center"
        >
          {/* Mobile layout: vertical list */}
          <div className="lg:hidden w-full space-y-8 py-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="project-card-mobile w-full"
              >
                <Link href={`/projects/${project.id}`} className="block group">
                  <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-card border border-border group-hover:border-primary/40 transition-all duration-500 shadow-[0_20px_40px_rgba(0,0,0,0.03)]">
                    {/* Background Image */}
                    <div className="absolute inset-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.heroImage}
                        alt={project.title}
                        className="w-full h-full object-cover opacity-85 group-hover:opacity-95 group-hover:scale-105 transition-all duration-700 select-none pointer-events-none"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                    </div>

                    {/* Info overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-[9px] font-bold uppercase tracking-widest rounded-full mb-2">
                        {project.category}
                      </span>
                      <h3 className="text-xl font-antonio font-bold uppercase tracking-tight text-white">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {/* Desktop layout: stacked full cards */}
          <div className="hidden lg:block w-full h-full relative">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="project-card-desktop absolute inset-0 flex items-center justify-center"
                style={{
                  willChange: "transform, opacity, filter",
                }}
              >
                <Link
                  href={`/projects/${project.id}`}
                  className="block group w-full h-full"
                  style={{
                    pointerEvents: index === activeIndex ? "auto" : "none",
                  }}
                >
                  <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-card border border-border group-hover:border-primary/45 transition-colors duration-500 shadow-[0_20px_40px_rgba(0,0,0,0.03)]">
                    {/* Full-bleed project image */}
                    <div className="absolute inset-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.heroImage}
                        alt={project.title}
                        className="w-full h-full object-cover opacity-85 group-hover:opacity-95 group-hover:scale-[1.03] transition-all duration-1000 ease-out select-none pointer-events-none"
                      />
                      {/* Cinematic gradient overlays */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
                    </div>

                    {/* Bottom content strip */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-10 lg:p-12 flex items-end justify-between">
                      <div className="space-y-3">
                        {/* Category pill */}
                        <span className="inline-block px-4 py-1.5 bg-primary text-primary-foreground text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] rounded-full shadow-lg">
                          {project.category}
                        </span>

                        {/* Project title */}
                        <h3 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-antonio font-bold uppercase tracking-tight text-white group-hover:text-primary transition-colors duration-500 leading-none">
                          {project.title}
                        </h3>

                        {/* Short description */}
                        <p className="text-sm sm:text-base text-white/50 max-w-lg leading-relaxed font-sans hidden sm:block">
                          {project.description}
                        </p>
                      </div>

                      {/* Right side: project number + year */}
                      <div className="hidden sm:flex flex-col items-end gap-1 text-white/30 font-mono text-xs tracking-widest">
                        <span className="text-4xl font-antonio font-bold text-white/10">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{project.year}</span>
                      </div>
                    </div>

                    {/* Hover arrow indicator */}
                    <div className="absolute top-8 right-8 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:border-primary/40">
                      <svg
                        className="w-5 h-5 text-white/60 group-hover:text-primary transition-colors duration-300 -rotate-45"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom: dot indicators (desktop) */}
        <div className="hidden lg:flex flex-shrink-0 pb-8 justify-center gap-3 items-center">
          {projects.map((_, index) => (
            <div
              key={index}
              className={`rounded-full transition-all duration-500 ${
                index === activeIndex
                  ? "w-8 h-2 bg-primary shadow-[0_0_12px_rgba(74,85,74,0.35)]"
                  : "w-2 h-2 bg-foreground/15 hover:bg-foreground/30"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Smooth Gradient Transition to Footer */}
      <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-t from-[#F4F3EF] to-transparent pointer-events-none z-20" />
    </section>
  )
}
