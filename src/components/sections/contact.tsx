"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, CheckCircle2, Loader2, Mail, Phone, MapPin, Github, Linkedin, ArrowRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

type FormStatus = "idle" | "loading" | "success"

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<FormStatus>("idle")
  const [errors, setErrors] = useState<FormErrors>({})

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}
    
    if (!name.trim()) {
      newErrors.name = "El nombre es obligatorio"
    }
    
    if (!email.trim()) {
      newErrors.email = "El correo es obligatorio"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Introduce un correo electrónico válido"
    }
    
    if (!message.trim()) {
      newErrors.message = "El mensaje es obligatorio"
    } else if (message.trim().length < 10) {
      newErrors.message = "El mensaje debe tener al menos 10 caracteres"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setStatus("loading")

    // Simulate API request
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setStatus("success")
      setName("")
      setEmail("")
      setMessage("")
      setErrors({})
    } catch (err) {
      setStatus("idle")
    }
  }

  const resetForm = () => {
    setStatus("idle")
  }

  return (
    <section id="contacto" className="py-24 border-t border-border/20 max-w-6xl mx-auto px-6 overflow-hidden relative">
      {/* Background glow decorator */}
      <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-primary/5 blur-[100px] pointer-events-none -z-10" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="space-y-4 mb-16 text-center lg:text-left"
      >
        <span className="text-xs font-semibold tracking-widest text-primary uppercase">
          03 / COLABORACIÓN
        </span>
        <h2 className="text-4xl md:text-5xl font-antonio font-bold tracking-tight uppercase">
          ¿Trabajamos juntos?
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Contact details & Socials */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-5 space-y-8"
        >
          <div className="space-y-4">
            <h3 className="text-2xl font-bold font-antonio uppercase tracking-tight text-foreground">
              ¡Hablemos de tu idea!
            </h3>
            <p className="text-base text-muted-foreground leading-relaxed">
              Si tienes un proyecto en mente, buscas optimizar tus sistemas con IoT o simplemente quieres saludar, 
              no dudes en ponerte en contacto. Responderé lo antes posible.
            </p>
          </div>

          {/* Contact Details List */}
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 border border-border/40 rounded-xl bg-secondary/5 dark:bg-secondary/10">
              <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-semibold">Correo Electrónico</p>
                <a href="mailto:diego@example.com" className="text-sm font-semibold hover:text-primary transition-colors">
                  diego@example.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 border border-border/40 rounded-xl bg-secondary/5 dark:bg-secondary/10">
              <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-semibold">Teléfono</p>
                <a href="tel:+1234567890" className="text-sm font-semibold hover:text-primary transition-colors">
                  +54 (11) 1234-5678
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 border border-border/40 rounded-xl bg-secondary/5 dark:bg-secondary/10">
              <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-semibold">Ubicación</p>
                <p className="text-sm font-semibold text-foreground">
                  Buenos Aires, Argentina
                </p>
              </div>
            </div>
          </div>

          {/* Social icons */}
          <div className="pt-4 flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border border-border/60 rounded-full hover:border-primary/50 hover:bg-secondary hover:text-primary transition-all duration-300"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border border-border/60 rounded-full hover:border-primary/50 hover:bg-secondary hover:text-primary transition-all duration-300"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Form Card with animated states */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-7"
        >
          <div className="border border-border/60 rounded-2xl bg-secondary/10 dark:bg-secondary/20 p-8 shadow-xs relative overflow-hidden min-h-[380px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {status !== "success" ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-foreground">
                      Nombre Completo
                    </label>
                    <Input
                      id="name"
                      placeholder="Tu nombre"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={status === "loading"}
                      className={errors.name ? "border-destructive focus-visible:ring-destructive/50" : ""}
                    />
                    {errors.name && (
                      <span className="text-xs text-destructive font-medium flex items-center mt-1">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-foreground">
                      Correo Electrónico
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="ejemplo@correo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={status === "loading"}
                      className={errors.email ? "border-destructive focus-visible:ring-destructive/50" : ""}
                    />
                    {errors.email && (
                      <span className="text-xs text-destructive font-medium flex items-center mt-1">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Message field */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-foreground">
                      Mensaje
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Cuéntame sobre tu proyecto o idea..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      disabled={status === "loading"}
                      rows={4}
                      className={errors.message ? "border-destructive focus-visible:ring-destructive/50" : ""}
                    />
                    {errors.message && (
                      <span className="text-xs text-destructive font-medium flex items-center mt-1">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <Button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full h-11 rounded-xl text-sm font-semibold tracking-wide justify-center flex gap-2 cursor-pointer shadow-md active:translate-y-px transition-all duration-200"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Enviando Mensaje...
                        </>
                      ) : (
                        <>
                          Enviar Mensaje
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </Button>
                  </div>
                </motion.form>
              ) : (
                // Success screen
                <motion.div
                  key="success-screen"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 100 }}
                  className="text-center space-y-6 py-6"
                >
                  <div className="inline-flex items-center justify-center p-3 rounded-full bg-primary/10 text-primary">
                    <CheckCircle2 className="w-12 h-12 animate-pulse" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold font-antonio uppercase tracking-tight text-foreground">
                      ¡Mensaje Enviado!
                    </h3>
                    <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                      Gracias por contactarme. He recibido tu mensaje correctamente y te responderé en breve.
                    </p>
                  </div>

                  <div className="pt-2">
                    <Button
                      onClick={resetForm}
                      variant="outline"
                      className="rounded-xl px-6 h-10 text-xs font-semibold gap-1.5"
                    >
                      Enviar otro mensaje
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
