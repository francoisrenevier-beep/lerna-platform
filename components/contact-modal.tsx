"use client"

import { useState } from "react"
import { X, MessageCircle, Send, CheckCircle } from "lucide-react"
import { SUJETS_CONTACT } from "@/lib/contact-sujets"

type FormData = {
  sujet: string
  nom: string
  email: string
  message: string
}

const EMPTY: FormData = { sujet: "", nom: "", email: "", message: "" }

export function ContactModal() {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState<FormData>(EMPTY)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? "Erreur inconnue")
      setSuccess(true)
      setForm(EMPTY)
    } catch (e) {
      setError((e instanceof Error ? e.message : null) ?? "Une erreur est survenue. Merci d'écrire directement à contact@learna.ch.")
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setOpen(false)
    setTimeout(() => {
      setSuccess(false)
      setError(null)
    }, 300)
  }

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Nous contacter"
        className="print:hidden fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-sm bg-navy px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white shadow-soft transition-all hover:bg-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald active:scale-95"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">Nous contacter</span>
      </button>

      {/* Backdrop */}
      {open && (
        <div
          className="print:hidden fixed inset-0 z-50 bg-navy-deep/50 backdrop-blur-sm"
          onClick={handleClose}
        />
      )}

      {/* Modal */}
      <div
        className={`print:hidden fixed bottom-0 right-0 z-50 w-full sm:bottom-6 sm:right-6 sm:w-[420px] transition-all duration-300 ${
          open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden rounded-t-md bg-cream shadow-soft sm:rounded-md">
          {/* Header */}
          <div className="flex items-center justify-between bg-navy px-6 py-5">
            <div>
              <p className="font-serif text-xl text-white">Nous contacter</p>
              <p className="mt-1 text-xs text-white/70">Réponse sous 48h ouvrables</p>
            </div>
            <button
              onClick={handleClose}
              aria-label="Fermer"
              className="rounded-sm p-1.5 text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-emerald"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6">
            {success ? (
              <div className="flex flex-col items-center py-6 text-center gap-3">
                <CheckCircle className="h-12 w-12 text-emerald-ink" />
                <p className="font-serif text-2xl text-navy">Message envoyé !</p>
                <p className="text-sm text-ink/75">
                  Nous reviendrons vers vous dans les 48 heures ouvrables.
                </p>
                <button
                  onClick={handleClose}
                  className="mt-2 rounded-sm border border-navy px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-navy transition-colors hover:bg-navy hover:text-white"
                >
                  Fermer
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-sujet" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.15em] text-navy">
                    Sujet <span className="text-[#B42318]">*</span>
                  </label>
                  <select
                    id="contact-sujet"
                    name="sujet"
                    required
                    value={form.sujet}
                    onChange={handleChange}
                    className="w-full rounded-sm border border-navy/25 bg-white px-3 py-2.5 text-base text-navy outline-none transition-colors placeholder:text-ink/45 focus:border-emerald-ink focus:ring-2 focus:ring-emerald/30 sm:text-sm"
                  >
                    <option value="" disabled>Choisir un sujet…</option>
                    {SUJETS_CONTACT.map((s) => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-nom" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.15em] text-navy">
                    Votre nom <span className="text-[#B42318]">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact-nom"
                    name="nom"
                    required
                    value={form.nom}
                    onChange={handleChange}
                    placeholder="Prénom Nom"
                    className="w-full rounded-sm border border-navy/25 bg-white px-3 py-2.5 text-base text-navy outline-none transition-colors placeholder:text-ink/45 focus:border-emerald-ink focus:ring-2 focus:ring-emerald/30 sm:text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.15em] text-navy">
                    Email <span className="text-[#B42318]">*</span>
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="vous@exemple.ch"
                    className="w-full rounded-sm border border-navy/25 bg-white px-3 py-2.5 text-base text-navy outline-none transition-colors placeholder:text-ink/45 focus:border-emerald-ink focus:ring-2 focus:ring-emerald/30 sm:text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.15em] text-navy">
                    Message <span className="text-[#B42318]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Décrivez votre demande…"
                    className="w-full rounded-sm border border-navy/25 bg-white px-3 py-2.5 text-base text-navy outline-none transition-colors placeholder:text-ink/45 focus:border-emerald-ink focus:ring-2 focus:ring-emerald/30 sm:text-sm resize-none"
                  />
                </div>

                {error && (
                  <p className="rounded-sm border border-[#B42318]/30 bg-[#FEF3F2] px-3 py-2 text-xs text-[#B42318]">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-sm bg-emerald px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-navy transition-colors hover:bg-emerald-dark hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {loading ? "Envoi en cours…" : "Envoyer"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
