"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github, ArrowUpRight, TrendingUp, Cpu, Network } from "lucide-react"
import { projects } from "@/lib/data"

export function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 80,
        damping: 15,
      },
    },
  }

  // Render a custom premium interactive preview for each project
  const renderProjectPreview = (projectId: string) => {
    switch (projectId) {
      case "inventario-facturacion":
        return (
          <div className="relative w-full h-48 bg-zinc-950 dark:bg-black/40 rounded-t-2xl overflow-hidden border-b border-border/10 flex items-center justify-center p-4">
            {/* Grid pattern background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none" />
            
            {/* Custom billing dashboard mockup */}
            <div className="w-full max-w-[240px] bg-background border border-border/40 rounded-xl p-3 shadow-md space-y-2 relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground font-mono">BILLING_PRO_V1.0</span>
                <span className="flex items-center gap-1 text-[10px] text-emerald-500 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live Feed
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-lg font-bold text-foreground font-mono">$12,480.00</span>
                <span className="text-[9px] text-emerald-500 flex items-center"><TrendingUp className="w-2.5 h-2.5 mr-0.5" /> +14.2%</span>
              </div>
              {/* Mini simulated bar chart */}
              <div className="h-12 flex items-end justify-between gap-1 pt-1">
                {[40, 65, 35, 80, 55, 90, 75].map((val, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ height: 0 }}
                    animate={{ height: `${val}%` }}
                    transition={{ delay: 0.5 + idx * 0.05, duration: 0.8, ease: "easeOut" }}
                    className="w-full bg-primary rounded-t-xs"
                  />
                ))}
              </div>
            </div>
          </div>
        )
      case "proyecto-medico-iot":
        return (
          <div className="relative w-full h-48 bg-zinc-950 dark:bg-black/40 rounded-t-2xl overflow-hidden border-b border-border/10 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[radial-gradient(#80808015_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
            
            {/* Custom ESP32 Cam / medical feed mockup */}
            <div className="w-full max-w-[240px] h-[130px] border border-border/40 bg-background/50 rounded-xl relative overflow-hidden flex flex-col justify-between p-3 shadow-md z-10">
              {/* Crosshair decoration */}
              <div className="absolute inset-0 border border-primary/10 pointer-events-none flex items-center justify-center">
                <div className="w-4 h-4 border border-primary/20 rounded-full" />
              </div>
              
              <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground z-10">
                <div className="flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-primary" />
                  <span>ESP32-CAM</span>
                </div>
                <div className="flex items-center gap-1 text-red-500 font-semibold uppercase tracking-wider animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  REC
                </div>
              </div>

              {/* Patient detection face boundary simulation */}
              <motion.div
                animate={{ scale: [0.98, 1.02, 0.98], opacity: [0.7, 0.9, 0.7] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="self-center w-20 h-16 border-2 border-dashed border-primary rounded-lg flex items-center justify-center relative"
              >
                <span className="absolute top-1 left-1 text-[8px] bg-primary/20 text-primary px-1 rounded font-mono">PACIENTE</span>
              </motion.div>

              <div className="flex items-center justify-between text-[8px] font-mono text-muted-foreground z-10">
                <span>FPS: 30</span>
                <span>RSSI: -64dBm</span>
              </div>
            </div>
          </div>
        )
      case "insight-segundo-cerebro":
        return (
          <div className="relative w-full h-48 bg-zinc-950 dark:bg-black/40 rounded-t-2xl overflow-hidden border-b border-border/10 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
            
            {/* Custom interactive network graph mockup */}
            <div className="relative w-full h-full flex items-center justify-center z-10">
              <Network className="absolute w-28 h-28 text-primary/10 animate-spin-[120s] duration-1000" />
              
              {/* Nodes and Links */}
              <svg className="absolute inset-0 w-full h-full stroke-primary/20 stroke-1 pointer-events-none">
                <line x1="120" y1="40" x2="70" y2="90" />
                <line x1="120" y1="40" x2="170" y2="90" />
                <line x1="70" y1="90" x2="120" y2="140" />
                <line x1="170" y1="90" x2="120" y2="140" />
                <line x1="70" y1="90" x2="170" y2="90" />
              </svg>

              {/* Animated Floating Node Points */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[30px] left-[110px] w-5 h-5 rounded-full bg-primary/20 border border-primary flex items-center justify-center shadow-lg"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-[80px] left-[60px] w-4 h-4 rounded-full bg-accent/20 border border-accent flex items-center justify-center shadow-lg"
              >
                <div className="w-1 h-1 rounded-full bg-accent" />
              </motion.div>

              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-[80px] left-[160px] w-4 h-4 rounded-full bg-accent/20 border border-accent flex items-center justify-center shadow-lg"
              >
                <div className="w-1 h-1 rounded-full bg-accent" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                className="absolute top-[130px] left-[110px] w-5 h-5 rounded-full bg-primary/20 border border-primary flex items-center justify-center shadow-lg"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              </motion.div>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <section id="proyectos" className="py-24 border-t border-border/20 max-w-6xl mx-auto px-6">
      {/* Header with scroll triggers */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="space-y-4 mb-16"
      >
        <span className="text-xs font-semibold tracking-widest text-primary uppercase">
          01 / TRABAJOS SELECCIONADOS
        </span>
        <h2 className="text-4xl md:text-5xl font-antonio font-bold tracking-tight uppercase">
          Proyectos Destacados
        </h2>
      </motion.div>

      {/* Projects interactive grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {projects.map((project) => (
          <motion.div
            key={project.id}
            variants={cardVariants}
            whileHover={{ y: -6 }}
            className="group relative flex flex-col h-full border border-border/50 hover:border-primary/50 rounded-2xl bg-secondary/5 dark:bg-secondary/10 overflow-hidden shadow-xs hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
          >
            {/* Visual Preview */}
            {renderProjectPreview(project.id)}

            {/* Content area */}
            <div className="flex-grow p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                {/* Badges / Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-secondary dark:bg-zinc-800/80 text-[10px] text-muted-foreground font-semibold px-2 py-0.5 rounded-full border border-border/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title & Year */}
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-xl font-bold font-antonio uppercase tracking-tight text-foreground group-hover:text-primary transition-colors duration-200">
                    {project.title}
                  </h3>
                  <span className="text-xs text-muted-foreground font-mono bg-secondary/50 px-2 py-0.5 rounded-sm border border-border/10">
                    {project.year}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex items-center gap-4 border-t border-border/10 text-xs">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-primary hover:opacity-80 ml-auto group/link"
                >
                  Ver Demo
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
