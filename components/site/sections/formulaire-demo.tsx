"use client"

import { useState } from "react"
import { SUJETS_DEMO } from "@/lib/contact-sujets"
import { Blob, Container, H2, Placeholder, Section, Souligne } from "@/components/site/primitives"

/**
 * Patron 8 — version éditoriale de `DemoForm` (components/demo-form.tsx).
 * Logique strictement identique : mêmes champs et mêmes noms, même
 * présélection du sujet depuis `?sujet=`, même envoi à /api/demo, mêmes
 * messages de succès et d'erreur. Seul l'habillage change : champs fins,
 * bordure 1 px, sans ombre.
 */

type FormData = {
  sujet: string
  sujetFormation: string
  prenom: string
  nom: string
  institution: string
  email: string
  telephone: string
  message: string
}

const SUJET_DEFAUT = SUJETS_DEMO[0].value

const EMPTY: FormData = {
  sujet: SUJET_DEFAUT,
  sujetFormation: "",
  prenom: "",
  nom: "",
  institution: "",
  email: "",
  telephone: "",
  message: "",
}

const champ =
  "w-full rounded-sm border border-navy/25 bg-white px-4 py-3 text-base text-navy outline-none transition-colors placeholder:text-ink/45 focus:border-emerald-ink focus:ring-2 focus:ring-emerald/30"
const etiquette = "mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-navy"
const requis = "text-[#B42318]"

export function FormulaireDemo({ sujetInitial }: { sujetInitial?: string }) {
  const sujetPreselection = SUJETS_DEMO.some((s) => s.value === sujetInitial)
    ? (sujetInitial as string)
    : SUJET_DEFAUT

  const [form, setForm] = useState<FormData>({
    ...EMPTY,
    sujet: sujetPreselection,
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? "Erreur inconnue")
      setSuccess(true)
      setForm({ ...EMPTY, sujet: sujetPreselection })
    } catch (e) {
      setError(
        (e instanceof Error ? e.message : null) ??
          "Une erreur est survenue. Merci de réessayer ou d'écrire à contact@learna.ch.",
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <Section fond="cream" id="contact" className="pt-12 sm:pt-16 lg:pt-20">
      <Blob className="-right-40 -top-40 h-[34rem] w-[34rem] bg-emerald/20" />
      <Container>
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <H2 className="sm:text-5xl">
              <Souligne texte="Demander une démonstration" mot="démonstration" />
            </H2>
            <p className="mt-6 text-lg text-ink/80">
              Découvrez Learna en 30 minutes avec l'un de nos responsables.
            </p>

            {success ? (
              <div className="mt-12 rounded-md bg-navy-deep p-8 text-white">
                <p className="font-serif text-2xl">Merci pour votre demande&nbsp;!</p>
                <p className="mt-3 text-white/75">
                  Nous reviendrons vers vous dans les 48 heures ouvrables.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-12 space-y-6">
                <div>
                  <label htmlFor="demo-sujet" className={etiquette}>
                    Sujet <span className={requis}>*</span>
                  </label>
                  <select
                    id="demo-sujet"
                    name="sujet"
                    required
                    value={form.sujet}
                    onChange={handleChange}
                    className={champ}
                  >
                    {SUJETS_DEMO.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Facultatif et toujours visible (voir DemoForm). */}
                <div>
                  <label htmlFor="sujetFormation" className={etiquette}>
                    Le sujet que vous aimeriez traiter (optionnel)
                  </label>
                  <input
                    type="text"
                    id="sujetFormation"
                    name="sujetFormation"
                    value={form.sujetFormation}
                    onChange={handleChange}
                    placeholder="Par exemple : l'accueil des nouveaux collaborateurs"
                    className={champ}
                  />
                  <p className="mt-2 text-sm text-ink/70">
                    Si vous avez déjà une idée pour votre formation signature.
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="demo-prenom" className={etiquette}>
                      Prénom <span className={requis}>*</span>
                    </label>
                    <input
                      type="text"
                      id="demo-prenom"
                      name="prenom"
                      required
                      value={form.prenom}
                      onChange={handleChange}
                      className={champ}
                    />
                  </div>
                  <div>
                    <label htmlFor="demo-nom" className={etiquette}>
                      Nom <span className={requis}>*</span>
                    </label>
                    <input
                      type="text"
                      id="demo-nom"
                      name="nom"
                      required
                      value={form.nom}
                      onChange={handleChange}
                      className={champ}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="demo-institution" className={etiquette}>
                    Nom de l&apos;institution <span className={requis}>*</span>
                  </label>
                  <input
                    type="text"
                    id="demo-institution"
                    name="institution"
                    required
                    value={form.institution}
                    onChange={handleChange}
                    className={champ}
                  />
                </div>

                <div>
                  <label htmlFor="demo-email" className={etiquette}>
                    Email professionnel <span className={requis}>*</span>
                  </label>
                  <input
                    type="email"
                    id="demo-email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className={champ}
                  />
                </div>

                <div>
                  <label htmlFor="demo-telephone" className={etiquette}>
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    id="demo-telephone"
                    name="telephone"
                    value={form.telephone}
                    onChange={handleChange}
                    className={champ}
                  />
                </div>

                <div>
                  <label htmlFor="demo-message" className={etiquette}>
                    Message (optionnel)
                  </label>
                  <textarea
                    id="demo-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    className={`${champ} resize-none`}
                  />
                </div>

                {error && (
                  <p className="rounded-sm border border-[#B42318]/30 bg-[#FEF3F2] px-4 py-3 text-sm text-[#B42318]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-sm bg-navy px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald disabled:opacity-60 sm:w-auto sm:px-10"
                >
                  {loading ? "Envoi en cours…" : "Envoyer ma demande"}
                </button>
              </form>
            )}
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <Placeholder className="sticky top-32 aspect-[3/4] w-full" />
          </div>
        </div>
      </Container>
    </Section>
  )
}
