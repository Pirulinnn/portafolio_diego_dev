"use client"

import { motion } from "framer-motion"
import { Briefcase, Calendar, Code, Database, Cpu, Wrench, ChevronRight } from "lucide-react"
import { skillsData, experienceData } from "@/lib/data"

export function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 }
    }
  }

  // Helper to map category title to corresponding icon
  const getCategoryIcon = (title: string) => {
    const t = title.toLowerCase()
    if (t.includes("frontend")) return <Code className="w-5 h-5 text-primary" />
    if (t.includes("backend")) return <Database className="w-5 h-5 text-primary" />
    if (t.includes("hardware") || t.includes("iot")) return <Cpu className="w-5 h-5 text-primary" />
    return <Wrench className="w-5 h-5 text-primary" />
  }

  return (
    <div className="relative w-full pb-0">
      <section className="relative pt-16 pb-32 sm:pt-24 sm:pb-48 border-t border-border/20 max-w-6xl mx-auto px-4 sm:px-6 overflow-visible">
        {/* Scroll-triggered Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="space-y-4 mb-16"
        >
          <span className="text-xs font-semibold tracking-widest text-primary uppercase">
            02 / EXPERIENCIA & TECNOLOGÍAS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-antonio font-bold tracking-tight uppercase">
            Sobre Mí
          </h2>
        </motion.div>

        {/* Fluid Columns */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16"
        >
          {/* Left Column: Reserved space for the floating ProfileCard on Desktop */}
          <div className="hidden lg:flex lg:col-span-4 relative min-h-[480px] justify-center">
            {/* Docking station card layout slot */}
            <div id="profile-card-dock" className="mt-[140px] w-[295px] aspect-[3/4] rounded-3xl border border-dashed border-primary/20 bg-primary/[0.01] flex flex-col items-center justify-center p-6 text-center select-none pointer-events-none transition-all duration-500 self-start">
              <div className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center mb-3">
                <div className="w-2 h-2 rounded-full bg-primary/40 animate-pulse" />
              </div>
              <span className="text-[9px] tracking-widest font-mono text-primary/30 uppercase">SISTEMA ACTIVO</span>
              <span className="text-[11px] tracking-wider font-antonio font-bold text-muted-foreground/60 uppercase mt-0.5">PERFIL_DIEGO_CONECTADO</span>
            </div>
          </div>

          {/* Right Column: Bio, Timeline & Tech Stack */}
          <div className="lg:col-span-8 space-y-12">
            {/* Bio Section */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold font-antonio uppercase tracking-tight text-foreground">
                Mi Trayectoria
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                Apasionado por la creación de aplicaciones web modernas, de alto rendimiento y estéticamente premium. 
                Tengo experiencia desarrollando sistemas de gestión comercial a medida, implementando interfaces de usuario 
                complejas altamente interactivas y estructurando bases de datos robustas.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                Mi enfoque se centra en crear soluciones de código limpio, interfaces de usuario de alta fidelidad 
                con animaciones fluidas, y arquitecturas backend optimizadas que resuelvan problemas reales del negocio.
              </p>
            </motion.div>

            {/* Two-column grid: Experience & Tech Stack */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
            {/* Timeline Experience */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold font-antonio uppercase tracking-tight text-foreground">
                Experiencia
              </h3>
              <div className="relative border-l border-border/80 pl-6 ml-2 space-y-8">
                {experienceData.map((exp, idx) => (
                  <div key={idx} className="relative group">
                    {/* Timeline point indicator */}
                    <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-primary bg-background group-hover:bg-primary transition-colors duration-300" />
                    
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-base font-bold text-foreground flex items-center gap-2">
                          <Briefcase className="w-4 h-4 text-muted-foreground" />
                          {exp.role}
                        </h4>
                        <span className="text-xs font-mono text-muted-foreground bg-secondary px-2 py-0.5 rounded-sm border border-border/20 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {exp.duration}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-primary">{exp.company}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Organized Tech Stack Cards */}
            <div className="space-y-6">
              <motion.div variants={itemVariants} className="space-y-4">
                <h3 className="text-2xl font-bold font-antonio uppercase tracking-tight text-foreground">
                  Habilidades Técnicas
                </h3>
              </motion.div>

              <div className="space-y-4">
                {skillsData.map((category, idx) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    whileHover={{ y: -4, scale: 1.01 }}
                    className="p-5 border border-border/50 rounded-2xl bg-card hover:border-primary/40 transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.01)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.02)]"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        {getCategoryIcon(category.title)}
                      </div>
                      <h4 className="text-sm font-bold font-antonio uppercase tracking-wider text-foreground">
                        {category.title}
                      </h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center text-xs font-medium bg-background border border-border/60 hover:border-primary/40 hover:shadow-[0_4px_12px_rgba(74,85,74,0.15)] hover:border-primary/50 px-2.5 py-0.5 rounded-full transition-all duration-300 cursor-default"
                        >
                          <ChevronRight className="w-3 h-3 text-primary mr-1" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Full-width Curved Transition Divider — sits in the full-width wrapper, fills with Projects gradient top color */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none z-20" style={{ marginBottom: '-1px' }}>
        <svg
          viewBox="0 0 1440 200"
          className="relative block w-full h-[60px] sm:h-[100px] md:h-[160px] lg:h-[200px] text-[#F4F3EF] fill-current"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0,80 C240,150 480,50 720,100 C960,150 1200,30 1440,70 L1440,200 L0,200 Z" />
        </svg>
      </div>
    </div>
  )
}
