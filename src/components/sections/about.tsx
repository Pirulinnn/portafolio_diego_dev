"use client"

import { motion } from "framer-motion"
import { Briefcase, Calendar, Code, Database, Cpu, Wrench, ChevronRight } from "lucide-react"
import { skillsData, experienceData } from "@/lib/data"

export function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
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
    <section id="sobre-mi" className="py-24 border-t border-border/20 max-w-6xl mx-auto px-6 overflow-hidden">
      {/* Scroll-triggered Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="space-y-4 mb-16"
      >
        <span className="text-xs font-semibold tracking-widest text-primary uppercase">
          02 / EXPERIENCIA & TECNOLOGÍAS
        </span>
        <h2 className="text-4xl md:text-5xl font-antonio font-bold tracking-tight uppercase">
          Sobre Mí
        </h2>
      </motion.div>

      {/* Fluid Columns */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16"
      >
        {/* Left Column: Bio & Professional Timeline */}
        <div className="lg:col-span-7 space-y-12">
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-2xl font-bold font-antonio uppercase tracking-tight text-foreground">
              Mi Trayectoria
            </h3>
            <p className="text-base text-muted-foreground leading-relaxed">
              Apasionado por la tecnología y la intersección entre el software moderno y el hardware físico. 
              Tengo experiencia desarrollando sistemas ERP a medida, implementando interfaces web complejas 
              y configurando dispositivos embebidos conectados (IoT) para telemedicina y automatización.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              Mi enfoque se centra en crear soluciones de código limpio, interfaces de usuario de alta fidelidad 
              con animaciones fluidas, y arquitecturas robustas que resuelvan problemas reales del negocio.
            </p>
          </motion.div>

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
        </div>

        {/* Right Column: Organized Tech Stack Cards */}
        <div className="lg:col-span-5 space-y-6">
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-2xl font-bold font-antonio uppercase tracking-tight text-foreground">
              Habilidades Técnicas
            </h3>
            <p className="text-sm text-muted-foreground">
              Herramientas, frameworks y lenguajes con los que trabajo de forma habitual.
            </p>
          </motion.div>

          <div className="space-y-4">
            {skillsData.map((category, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ x: 4 }}
                className="p-5 border border-border/50 rounded-2xl bg-secondary/5 dark:bg-secondary/10 hover:border-primary/30 transition-all duration-300 shadow-xs"
              >
                <div className="flex items-center gap-3 mb-4">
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
                      className="inline-flex items-center text-xs font-medium bg-background border border-border/60 hover:border-primary/40 px-3 py-1 rounded-full transition-all duration-200"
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
      </motion.div>
    </section>
  )
}
