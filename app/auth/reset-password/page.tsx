"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"
import { Lock, Eye, EyeOff, AlertCircle, Loader2 } from "lucide-react"

type PageState = "loading" | "form" | "expired" | "success"

type PasswordFieldProps = {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  autoFocus?: boolean
}

function PasswordField({ id, label, value, onChange, autoFocus }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-navy">
        {label}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/50">
          <Lock className="w-4 h-4" />
        </span>
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="new-password"
          autoFocus={autoFocus}
          placeholder="••••••••"
          className="w-full rounded-sm border border-navy/25 bg-white py-3 pl-10 pr-11 text-base text-navy transition-colors placeholder:text-ink/45 focus:border-emerald-ink focus:outline-none focus:ring-2 focus:ring-emerald/30"
        />
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setVisible(!visible)}
          aria-label={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/50 transition-colors hover:text-navy"
        >
          {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
    </div>
  )
}

export default function ResetPasswordPage() {
  const [pageState, setPageState] = useState<PageState>("loading")
  const [password, setPassword] = useState("")
  const [passwordConfirm, setPasswordConfirm] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  useEffect(() => {
    // createBrowserClient processes the URL hash automatically and fires PASSWORD_RECOVERY
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setPageState("form")
      }
    })

    // Fallback: if we already have a session (e.g. page refresh after recovery)
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setPageState((prev) => (prev === "loading" ? "form" : prev))
      }
    })

    // If no recovery event fires within 4s, the link is invalid or expired
    const timeout = setTimeout(() => {
      setPageState((prev) => (prev === "loading" ? "expired" : prev))
    }, 4000)

    return () => {
      subscription.unsubscribe()
      clearTimeout(timeout)
    }
  }, [])

  const handleSubmit = async () => {
    setError("")

    if (!password || !passwordConfirm) {
      setError("Veuillez remplir les deux champs.")
      return
    }
    if (password !== passwordConfirm) {
      setError("Les mots de passe ne correspondent pas.")
      return
    }
    if (password.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères.")
      return
    }

    setSubmitting(true)
    const { error: updateError } = await supabase.auth.updateUser({ password })
    setSubmitting(false)

    if (updateError) {
      setError(
        updateError.message.includes("expired")
          ? "Ce lien a expiré. Veuillez demander un nouveau lien de réinitialisation."
          : "Une erreur est survenue. Veuillez réessayer ou demander un nouveau lien."
      )
      return
    }

    setPageState("success")
    setTimeout(() => router.push("/dashboard"), 2500)
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-cream px-4 py-10 text-ink">
      {/* Décor d'arrière-plan */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{ top: -160, right: -120, width: 520, height: 520, background: "rgba(61,191,160,0.22)", filter: "blur(64px)" }}
      />
      <div
        className="absolute pointer-events-none rounded-full"
        style={{ bottom: -180, left: -140, width: 520, height: 520, background: "rgba(221,227,234,0.9)", filter: "blur(64px)" }}
      />

      <div className="relative mb-6 text-center">
        <a href="/">
          <img src="/logo-learna-compact.png" alt="LEARNA" className="mx-auto h-24 w-auto mix-blend-multiply" />
        </a>
      </div>

      <div
        className="relative z-10 w-full max-w-md rounded-md bg-white p-8 shadow-soft sm:p-10"
      >

        {/* Loading */}
        {pageState === "loading" && (
          <div className="text-center py-6">
            <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-emerald border-t-transparent" />
            <p className="text-sm text-ink/70">Vérification du lien en cours…</p>
          </div>
        )}

        {/* Lien expiré ou invalide */}
        {pageState === "expired" && (
          <div className="text-center py-4">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              </svg>
            </div>
            <h2 className="mb-3 font-serif text-2xl font-normal text-navy">Lien invalide ou expiré</h2>
            <p className="mb-6 text-sm leading-relaxed text-ink/75">
              Ce lien de réinitialisation n'est plus valide. Les liens expirent après 24 heures.
            </p>
            <a
              href="/connexion"
              className="inline-block w-full rounded-sm bg-navy py-4 text-center text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald"
            >
              Retour à la connexion
            </a>
          </div>
        )}

        {/* Formulaire */}
        {pageState === "form" && (
          <div>
            <h2 className="mb-2 font-serif text-3xl font-normal text-navy">Nouveau mot de passe</h2>
            <p className="mb-8 text-sm leading-relaxed text-ink/75">Choisissez un mot de passe sécurisé d'au moins 8 caractères.</p>

            {error && (
              <div className="mb-5 flex items-start gap-2.5 rounded-sm border border-red-200 bg-red-50 p-3.5 text-sm text-red-700" role="alert">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form
              className="space-y-5"
              onSubmit={(e) => { e.preventDefault(); handleSubmit() }}
            >
              <PasswordField
                id="new-password"
                label="Nouveau mot de passe"
                value={password}
                onChange={setPassword}
                autoFocus
              />
              <PasswordField
                id="new-password-confirm"
                label="Confirmer le mot de passe"
                value={passwordConfirm}
                onChange={setPasswordConfirm}
              />
              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-sm bg-emerald py-4 text-xs font-semibold uppercase tracking-[0.15em] text-navy transition-all hover:bg-emerald-dark hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald disabled:opacity-60"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {submitting ? "Enregistrement…" : "Enregistrer le mot de passe"}
              </button>
            </form>
          </div>
        )}

        {/* Succès */}
        {pageState === "success" && (
          <div className="text-center py-4">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald/15">
              <svg className="h-6 w-6 text-emerald-ink" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="mb-3 font-serif text-2xl font-normal text-navy">Mot de passe mis à jour</h2>
            <p className="text-sm leading-relaxed text-ink/75">
              Votre mot de passe a été modifié. Vous allez être redirigé vers votre tableau de bord…
            </p>
          </div>
        )}
      </div>

      {pageState !== "success" && (
        <a href="/connexion" className="relative z-10 mt-8 text-sm text-ink/70 transition-colors hover:text-navy">
          ← Retour à la connexion
        </a>
      )}
    </div>
  )
}
