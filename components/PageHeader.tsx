import React from "react"

type PageHeaderProps = {
  titre: string
  sousTitre?: string
  surtitre?: string
  gradient?: boolean
  right?: React.ReactNode
}

export function PageHeader({ titre, sousTitre, surtitre, gradient = false, right }: PageHeaderProps) {
  if (gradient) {
    return (
      <div className="relative overflow-hidden bg-navy px-4 md:px-8 py-6 md:py-9 flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Formes floues décoratives */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-emerald/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-16 h-48 w-48 rounded-full bg-mist/15 blur-3xl"
        />

        {/* Contenu gauche */}
        <div className="relative z-10">
          {surtitre && (
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
              {surtitre}
            </p>
          )}
          <h1 className="font-serif text-3xl md:text-4xl font-normal leading-tight text-white">{titre}</h1>
          {sousTitre && (
            <p className="mt-1.5 text-sm font-medium text-emerald">
              {sousTitre}
            </p>
          )}
        </div>

        {/* Contenu droit (slot optionnel) */}
        {right && <div className="relative z-10 flex items-center gap-3 flex-wrap">{right}</div>}
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden border-b border-navy/10 bg-cream px-4 md:px-8 py-5 md:py-8 flex flex-col md:flex-row md:items-center justify-between gap-3">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-emerald/15 blur-3xl"
      />
      <div className="relative">
        <h1 className="font-serif text-3xl md:text-4xl font-normal leading-tight text-navy">
          {titre}
        </h1>
        {sousTitre && (
          <p className="mt-1.5 text-sm text-ink/70">
            {sousTitre}
          </p>
        )}
      </div>
      {right && <div className="relative flex items-center gap-3">{right}</div>}
    </div>
  )
}
