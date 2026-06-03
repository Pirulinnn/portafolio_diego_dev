"use client"

import React, { useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, CheckCircle2, Loader2, Mail, Phone, MapPin, ArrowRight, AlertCircle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { contactInfo } from "@/lib/data"

type FormStatus = "idle" | "loading" | "success" | "error"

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

  const clearFieldError = useCallback((field: keyof FormErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }, [])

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

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || "Fallo al enviar el mensaje")
      }

      setStatus("success")
      setName("")
      setEmail("")
      setMessage("")
      setErrors({})
    } catch (error) {
      console.error("Error al enviar el formulario:", error)
      setStatus("error")
      // Auto-reset error state after 6 seconds
      setTimeout(() => setStatus("idle"), 6000)
    }
  }

  const resetForm = () => {
    setStatus("idle")
  }

  return (
    <div className="py-12 sm:py-16 max-w-6xl mx-auto px-4 sm:px-6 relative z-10">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
        className="space-y-4 mb-12 sm:mb-16 text-center lg:text-left"
      >
        <span className="text-xs font-semibold tracking-widest text-[#F2F0EF]/60 uppercase">
          03 / COLABORACIÓN
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-antonio font-bold tracking-tight uppercase text-[#F2F0EF]">
          ¿Trabajamos juntos?
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Column: Contact details & Socials */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.1 }}
          className="lg:col-span-5 space-y-8"
        >
          <div className="space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold font-antonio uppercase tracking-tight text-[#F2F0EF]">
              ¡Hablemos de tu idea!
            </h3>
            <p className="text-sm sm:text-base text-[#F2F0EF]/80 leading-relaxed">
              Si tienes un proyecto en mente, buscas optimizar tus sistemas o simplemente quieres saludar,
              no dudes en ponerte en contacto. Responderé lo antes posible.
            </p>
          </div>

          {/* Contact Details List — driven by centralized data */}
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 border border-border/60 rounded-xl bg-card shadow-[0_4px_12px_rgba(0,0,0,0.01)]">
              <div className="p-2 sm:p-2.5 bg-primary/10 rounded-lg text-primary shrink-0">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground font-semibold">Correo Electrónico</p>
                <a href={`mailto:${contactInfo.email}`} className="text-sm font-semibold text-[#1C1B1A] hover:text-primary transition-colors truncate block">
                  {contactInfo.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 border border-border/60 rounded-xl bg-card shadow-[0_4px_12px_rgba(0,0,0,0.01)]">
              <div className="p-2 sm:p-2.5 bg-primary/10 rounded-lg text-primary shrink-0">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground font-semibold">Teléfono</p>
                <a href={`tel:${contactInfo.phone.replace(/[\s()-]/g, "")}`} className="text-sm font-semibold text-[#1C1B1A] hover:text-primary transition-colors">
                  {contactInfo.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 border border-border/60 rounded-xl bg-card shadow-[0_4px_12px_rgba(0,0,0,0.01)]">
              <div className="p-2 sm:p-2.5 bg-primary/10 rounded-lg text-primary shrink-0">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground font-semibold">Ubicación</p>
                <p className="text-sm font-semibold text-foreground">
                  {contactInfo.location}
                </p>
              </div>
            </div>
          </div>

        </motion.div>

        {/* Right Column: Form Card with animated states */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.2 }}
          className="lg:col-span-7"
        >
          <div className="border border-border rounded-2xl bg-card p-5 sm:p-8 shadow-[0_20px_40px_rgba(0,0,0,0.03)] relative min-h-[450px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                // Success screen
                <motion.div
                  key="success-screen"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ type: "spring" as const, stiffness: 100 }}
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
                      className="rounded-xl px-6 h-10 text-xs font-semibold gap-1.5 text-[#1C1B1A] border-[#1C1B1A]/15 hover:bg-secondary/50 hover:text-[#1C1B1A] dark:text-[#1C1B1A] dark:border-[#1C1B1A]/15 dark:hover:bg-secondary/50"
                    >
                      Enviar otro mensaje
                      <ArrowRight className="w-3.5 h-3.5 text-[#1C1B1A]" />
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  {/* Error banner for unexpected failures */}
                  <AnimatePresence>
                    {status === "error" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-xs font-medium"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        Ha ocurrido un error inesperado. Por favor, intenta nuevamente.
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-semibold uppercase tracking-wider text-foreground">
                      Nombre Completo
                    </label>
                    <Input
                      id="contact-name"
                      placeholder="Tu nombre"
                      value={name}
                      onChange={(e) => { setName(e.target.value); clearFieldError("name") }}
                      disabled={status === "loading"}
                      className={errors.name ? "border-destructive focus-visible:ring-destructive/50" : ""}
                    />
                    <AnimatePresence>
                      {errors.name && (
                        <motion.span
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          className="text-xs text-destructive font-medium flex items-center gap-1 mt-1"
                        >
                          <AlertCircle className="w-3 h-3" />
                          {errors.name}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-semibold uppercase tracking-wider text-foreground">
                      Correo Electrónico
                    </label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="ejemplo@correo.com"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); clearFieldError("email") }}
                      disabled={status === "loading"}
                      className={errors.email ? "border-destructive focus-visible:ring-destructive/50" : ""}
                    />
                    <AnimatePresence>
                      {errors.email && (
                        <motion.span
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          className="text-xs text-destructive font-medium flex items-center gap-1 mt-1"
                        >
                          <AlertCircle className="w-3 h-3" />
                          {errors.email}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Message field */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-xs font-semibold uppercase tracking-wider text-foreground">
                      Mensaje
                    </label>
                    <Textarea
                      id="contact-message"
                      placeholder="Cuéntame sobre tu proyecto o idea..."
                      value={message}
                      onChange={(e) => { setMessage(e.target.value); clearFieldError("message") }}
                      disabled={status === "loading"}
                      rows={4}
                      className={errors.message ? "border-destructive focus-visible:ring-destructive/50" : ""}
                    />
                    <AnimatePresence>
                      {errors.message && (
                        <motion.span
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          className="text-xs text-destructive font-medium flex items-center gap-1 mt-1"
                        >
                          <AlertCircle className="w-3 h-3" />
                          {errors.message}
                        </motion.span>
                      )}
                    </AnimatePresence>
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
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
