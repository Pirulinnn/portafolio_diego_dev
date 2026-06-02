"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { ArrowRight, Cpu, Sparkles } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      // ——— Entry animations ———

      // Card: elastic pop-in
      gsap.from(".profile-card", {
        scale: 0.85,
        opacity: 0,
        duration: 1.4,
        ease: "elastic.out(1, 0.75)",
        delay: 0.45,
      })

      // Text elements: staggered slide-up
      gsap.from(".hero-text", {
        y: 60,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.15,
      })

      // Badge: fade-in
      gsap.from(".hero-badge", {
        y: -20,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
        delay: 0.05,
      })

      // CTA buttons: staggered
      gsap.from(".hero-cta", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        delay: 0.8,
      })

      let mm: gsap.MatchMedia | null = null
      let wrapperCard: HTMLElement | null = null
      let mouseMoveHandler: ((e: MouseEvent) => void) | null = null
      let mouseLeaveHandler: ((e: MouseEvent) => void) | null = null

      // ——— 3D Hover Tilt Micro-interaction ———
      const innerCard = document.querySelector(".profile-card-inner") as HTMLElement
      wrapperCard = document.querySelector(".profile-card") as HTMLElement
      if (innerCard && wrapperCard) {
        // Set perspective properties
        gsap.set(innerCard, { transformStyle: "preserve-3d", transformPerspective: 1000 })

        const tiltX = gsap.quickTo(innerCard, "rotationX", { duration: 0.4, ease: "power2.out" })
        const tiltY = gsap.quickTo(innerCard, "rotationY", { duration: 0.4, ease: "power2.out" })
        const tiltZ = gsap.quickTo(innerCard, "z", { duration: 0.4, ease: "power2.out" })

        mouseMoveHandler = (e: MouseEvent) => {
          const rect = innerCard.getBoundingClientRect()
          const cardCenterX = rect.left + rect.width / 2
          const cardCenterY = rect.top + rect.height / 2
          const mouseX = e.clientX - cardCenterX
          const mouseY = e.clientY - cardCenterY

          const angleX = -(mouseY / (rect.height / 2)) * 14
          const angleY = (mouseX / (rect.width / 2)) * 14

          tiltX(angleX)
          tiltY(angleY)
          tiltZ(30) // Lift the card on the Z axis
        }

        mouseLeaveHandler = () => {
          tiltX(0)
          tiltY(0)
          tiltZ(0)
        }

        wrapperCard.addEventListener("mousemove", mouseMoveHandler)
        wrapperCard.addEventListener("mouseleave", mouseLeaveHandler)
      }

      // ——— ScrollTrigger: Card travels from Hero into About ———
      // Setup on a short timeout to guarantee sibling DOM elements (#about-section) are fully rendered and layouted
      const initScrollTrigger = () => {
        const heroEl = document.getElementById("hero")
        const aboutEl = document.getElementById("about-section")

        if (!heroEl || !aboutEl) return

        // Pre-set 3D properties on card wrappers for GPU acceleration
        gsap.set("#desktop-profile-card, #mobile-profile-card", {
          transformPerspective: 2000,
          transformStyle: "preserve-3d",
          willChange: "transform",
        })

        // Helper: walk offsetParent chain to get absolute document position (immune to scroll & transforms)
        const getDocOffset = (el: HTMLElement) => {
          let top = 0, left = 0
          let current: HTMLElement | null = el
          while (current) {
            top += current.offsetTop
            left += current.offsetLeft
            current = current.offsetParent as HTMLElement | null
          }
          return { top, left }
        }

        mm = gsap.matchMedia()

        mm.add(
          {
            isDesktop: "(min-width: 1024px)",
            isMobileOrTablet: "(max-width: 1023px)",
          },
          (context) => {
            const { isDesktop, isMobileOrTablet } = context.conditions as {
              isDesktop: boolean
              isMobileOrTablet: boolean
            }

            if (isDesktop) {
              const tl = gsap.timeline({
                scrollTrigger: {
                  trigger: heroEl,
                  start: "top top",
                  endTrigger: aboutEl,
                  end: "top 10%",
                  scrub: 1.5,
                  invalidateOnRefresh: true,
                },
              })

              // Fade hero text to sides
              tl.to(".hero-left-block", {
                x: -160,
                opacity: 0,
                ease: "power2.inOut",
              }, 0)

              tl.to(".hero-right-block", {
                x: 160,
                opacity: 0,
                ease: "power2.inOut",
              }, 0)

              // Card movement: travel to dock position (offset-based for pixel-perfect centering)
              tl.to("#desktop-profile-card", {
                y: () => {
                  const card = document.getElementById("desktop-profile-card")
                  const dock = document.getElementById("profile-card-dock")
                  if (!card || !dock) return 900
                  const cardPos = getDocOffset(card)
                  const dockPos = getDocOffset(dock)
                  const cardCenterY = cardPos.top + card.offsetHeight / 2
                  const dockCenterY = dockPos.top + dock.offsetHeight / 2
                  return dockCenterY - cardCenterY
                },
                x: () => {
                  const card = document.getElementById("desktop-profile-card")
                  const dock = document.getElementById("profile-card-dock")
                  if (!card || !dock) return -380
                  const cardPos = getDocOffset(card)
                  const dockPos = getDocOffset(dock)
                  const cardCenterX = cardPos.left + card.offsetWidth / 2
                  const dockCenterX = dockPos.left + dock.offsetWidth / 2
                  return dockCenterX - cardCenterX
                },
                scale: 0.82,
                zIndex: 9999,
                ease: "power2.inOut",
              }, 0)

              // Card rotation: smooth continuous 360° Y spin (separate tween for fluid feel)
              tl.to("#desktop-profile-card", {
                rotationY: 360,
                ease: "none",
              }, 0)

            } else if (isMobileOrTablet) {
              // Disable ScrollTrigger card drop on mobile/tablet.
              // Instead, create a gentle automatic up-and-down floating loop for whichever card is active:
              gsap.to("#desktop-profile-card, #mobile-profile-card", {
                y: -12,
                duration: 2.2,
                repeat: -1,
                yoyo: true,
                ease: "power1.inOut",
              })
            }
          }
        )
      }

      const timer = setTimeout(initScrollTrigger, 100)
      return () => {
        clearTimeout(timer)
        if (mm) {
          mm.revert()
        }
        if (wrapperCard) {
          if (mouseMoveHandler) wrapperCard.removeEventListener("mousemove", mouseMoveHandler)
          if (mouseLeaveHandler) wrapperCard.removeEventListener("mouseleave", mouseLeaveHandler)
        }
      }
    },
    { scope: heroRef }
  )

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[90vh] flex flex-col justify-center items-center px-4 sm:px-6 pt-28 pb-16 sm:py-20 max-w-6xl mx-auto overflow-visible"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-primary/10 blur-[80px] md:blur-[120px] pointer-events-none -z-10 animate-pulse" />
      <div className="absolute top-10 right-10 w-24 h-24 rounded-full bg-accent/5 blur-[40px] pointer-events-none -z-10" />

      <div className="w-full space-y-10 relative z-10">
        {/* Badge */}
        <div className="hero-badge text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/80 border border-border/40 backdrop-blur-xs text-xs font-semibold tracking-widest text-primary uppercase shadow-xs">
            <Cpu className="w-3.5 h-3.5 animate-pulse" />
            <span>Desarrollador Full Stack &amp; IoT</span>
            <Sparkles className="w-3 h-3 text-amber-400" />
          </div>
        </div>

        {/* ===== MOBILE LAYOUT (stacked) ===== */}
        <div className="md:hidden text-center space-y-6">
          <h1 className="hero-mobile-top hero-text text-5xl sm:text-6xl font-antonio font-bold tracking-tighter uppercase leading-[0.9] select-none text-foreground">
            DISEÑO
          </h1>

          {/* Card */}
          <div id="mobile-profile-card" className="profile-card mx-auto relative z-20 aspect-[3/4] w-[240px] sm:w-[280px]">
            <ProfileCard />
          </div>

          <h1 className="hero-mobile-bottom hero-text text-5xl sm:text-6xl font-antonio font-bold tracking-tighter uppercase leading-[0.9] select-none">
            <span className="block bg-linear-to-r from-primary via-primary/80 to-accent bg-clip-text text-transparent">
              INTEGRACIÓN
            </span>
            <span className="block text-foreground">DIGITAL</span>
          </h1>
        </div>

        {/* ===== DESKTOP LAYOUT (horizontal: text – card – text) ===== */}
        <div className="hidden md:block">
          <div className="flex items-center justify-center gap-4 lg:gap-6">
            {/* Left text block */}
            <div className="hero-left-block text-right flex-shrink-0">
              <span className="hero-text block text-sm font-antonio font-bold tracking-widest text-muted-foreground uppercase mb-2">
                Diego.Dev
              </span>
              <span className="hero-text block text-7xl lg:text-8xl xl:text-9xl font-antonio font-bold tracking-tighter uppercase leading-[0.85] text-foreground select-none">
                DISEÑO
              </span>
            </div>

            {/* Center: Profile Card */}
            <div id="desktop-profile-card" className="profile-card relative z-20 flex-shrink-0 aspect-[3/4] w-[240px] sm:w-[280px] md:w-[320px] lg:w-[360px]">
              <ProfileCard />
            </div>

            {/* Right text block */}
            <div className="hero-right-block text-left flex-shrink-0">
              <span className="hero-text block text-7xl lg:text-8xl xl:text-9xl font-antonio font-bold tracking-tighter uppercase leading-[0.85] select-none">
                <span className="bg-linear-to-r from-primary via-primary/80 to-accent bg-clip-text text-transparent">INTE&shy;GRACIÓN</span>
              </span>
              <p className="hero-text mt-3 text-sm text-muted-foreground max-w-[240px] leading-relaxed">
                Especialista en aplicaciones web de alto rendimiento.
              </p>
            </div>
          </div>
        </div>

        {/* Sub-text (mobile only) */}
        <p className="hero-text md:hidden text-base text-muted-foreground max-w-md mx-auto font-sans leading-relaxed text-center">
          Hola, soy <span className="text-foreground font-semibold">Diego</span>.
          Creo aplicaciones web modernas y responsivas a la medida de tus necesidades.
        </p>

        {/* CTA buttons */}
        <div className="pt-2 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <motion.a
            href="#proyectos"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="hero-cta group relative inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-primary/35 transition-all duration-300 focus:outline-hidden focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Ver Proyectos
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </motion.a>

          <motion.a
            href="#footer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="hero-cta inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-full border border-border bg-background/50 hover:bg-secondary backdrop-blur-xs px-8 text-sm font-semibold text-foreground transition-all duration-300 focus:outline-hidden focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Hablemos
          </motion.a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground/60 hidden md:flex flex-col items-center gap-1.5 animate-bounce">
        <span className="text-[10px] tracking-widest uppercase font-semibold">Scroll</span>
        <div className="w-1.5 h-6 rounded-full border border-border/80 flex justify-center p-0.5">
          <div className="w-1 h-1.5 rounded-full bg-primary" />
        </div>
      </div>
    </section>
  )
}

function ProfileCard() {
  return (
    <div className="profile-card-inner relative w-full h-full rounded-3xl overflow-hidden bg-card/75 border border-border backdrop-blur-md shadow-[0_20px_40px_rgba(0,0,0,0.03)] group transition-shadow duration-300">
      {/* Decorative inner border */}
      <div className="absolute inset-0 rounded-3xl border border-white/5 pointer-events-none z-20" />

      {/* Subtle glow behind the card */}
      <div className="absolute -inset-1 bg-gradient-to-tr from-primary to-accent rounded-3xl blur-md opacity-25 group-hover:opacity-45 transition-opacity duration-700 -z-10" />

      {/* Profile image — purely visual, no text */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/elements/foto_card.PNG"
        alt="Diego"
        className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105 select-none pointer-events-none"
      />
    </div>
  )
}
