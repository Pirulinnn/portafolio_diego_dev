"use client"

import { motion } from "framer-motion"
import { ArrowRight, Cpu, Sparkles } from "lucide-react"

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  }

  const bgGlowVariants = {
    animate: {
      scale: [1, 1.1, 1],
      opacity: [0.15, 0.25, 0.15],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut" as const,
      },
    },
  }

  return (
    <section
      id="inicio"
      className="relative min-h-[90vh] flex flex-col justify-center items-center px-6 py-20 text-center max-w-5xl mx-auto overflow-hidden"
    >
      {/* Ambient background glow effects */}
      <motion.div
        variants={bgGlowVariants}
        animate="animate"
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-primary/10 blur-[80px] md:blur-[120px] pointer-events-none -z-10"
      />
      <div className="absolute top-10 right-10 w-24 h-24 rounded-full bg-accent/5 blur-[40px] pointer-events-none -z-10" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8 relative z-10"
      >
        {/* Floating badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/80 border border-border/40 backdrop-blur-xs text-xs font-semibold tracking-widest text-primary uppercase shadow-xs"
        >
          <Cpu className="w-3.5 h-3.5 animate-pulse" />
          <span>Desarrollador Full Stack & IoT</span>
          <Sparkles className="w-3 h-3 text-amber-400" />
        </motion.div>

        {/* Huge headline with Antonio font and mask transition effect */}
        <motion.div variants={itemVariants} className="space-y-2">
          <h1 className="text-6xl sm:text-7xl md:text-9xl font-antonio font-bold tracking-tighter uppercase leading-[0.9] select-none">
            <span className="block text-foreground">DISEÑO E</span>
            <span className="block bg-linear-to-r from-primary via-primary/80 to-accent bg-clip-text text-transparent">
              INTEGRACIÓN
            </span>
            <span className="block text-foreground">DIGITAL</span>
          </h1>
        </motion.div>

        {/* Dynamic sub-text */}
        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-sans leading-relaxed"
        >
          Hola, soy <span className="text-foreground font-semibold">Diego</span>. 
          Me especializo en crear aplicaciones web modernas de alto rendimiento 
          e integrar hardware inteligente (IoT) con interfaces intuitivas y animaciones fluidas.
        </motion.p>

        {/* Interactive CTA buttons with smooth hover animations */}
        <motion.div
          variants={itemVariants}
          className="pt-6 flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#proyectos"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="group relative inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-primary/35 transition-all duration-300 focus:outline-hidden focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            Ver Proyectos
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </motion.a>

          <motion.a
            href="#contacto"
            whileHover={{ scale: 1.03, backgroundColor: "var(--secondary)" }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-full border border-border bg-background/50 backdrop-blur-xs px-8 text-sm font-semibold text-foreground transition-all duration-300 focus:outline-hidden focus:ring-2 focus:ring-ring"
          >
            Hablemos
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Subtle indicator scroll down */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: [0, 1, 0], y: [0, 8, 0] }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut" as const,
          delay: 1.5,
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground/60 hidden md:flex flex-col items-center gap-1.5"
      >
        <span className="text-[10px] tracking-widest uppercase font-semibold">Scroll</span>
        <div className="w-1.5 h-6 rounded-full border border-border/80 flex justify-center p-0.5">
          <div className="w-1 h-1.5 rounded-full bg-primary animate-bounce" />
        </div>
      </motion.div>
    </section>
  )
}
