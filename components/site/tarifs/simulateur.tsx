"use client"

import { useState } from "react"
import Link from "next/link"
import { Check, PenLine } from "lucide-react"

import { COUVERTURE } from "@/components/tarifs-simulateur-etp"
import {
  calculerTarifEtp,
  ETP_EXEMPLE,
  formaterMontant,
  lireEtp,
  MAX_ETP_SELF_SERVICE,
  PRICE_PER_ETP_MONTH,
  SIGNATURE_MIN_ETP,
} from "@/lib/pricing/tarifs"

/**
 * Habillage éditorial de `TarifsSimulateurEtp`. Logique strictement identique :
 * même saisie texte (virgule décimale acceptée), même `lireEtp`, même
 * `calculerTarifEtp`, mêmes branches (saisie invalide, sur devis, résultat),
 * mêmes libellés. Seules les classes changent.
 */
export function SimulateurEtp() {
  const [saisie, setSaisie] = useState(String(ETP_EXEMPLE))

  const etp = lireEtp(saisie)
  const tarif = etp === null ? null : calculerTarifEtp(etp)

  return (
    <div className="rounded-md bg-white p-6 shadow-soft sm:p-10">
      <div className="grid gap-10 md:grid-cols-2 md:items-start">
        {/* Saisie */}
        <div>
          <label
            htmlFor="etp-etablissement"
            className="block text-xs font-semibold uppercase tracking-[0.15em] text-emerald-ink"
          >
            Nombre d&apos;ETP de votre établissement
          </label>
          <input
            id="etp-etablissement"
            name="etp"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={saisie}
            onChange={(e) => setSaisie(e.target.value)}
            aria-describedby="etp-aide"
            aria-invalid={etp === null}
            className="mt-4 w-full rounded-sm border border-navy/25 bg-cream/60 px-4 py-3 font-serif text-4xl text-navy tabular-nums outline-none transition-colors focus:border-emerald-ink focus:ring-2 focus:ring-emerald/40"
          />
          <p id="etp-aide" className="mt-3 text-sm leading-relaxed text-ink/70">
            Total des ETP, toutes fonctions confondues, selon votre dernier
            rapport annuel ou votre budget.
          </p>
        </div>

        {/* Résultat */}
        <div aria-live="polite">
          {tarif === null ? (
            <div className="rounded-sm bg-sand p-6">
              <p className="text-base leading-relaxed text-navy">
                Indiquez un nombre d&apos;ETP supérieur à zéro.
              </p>
            </div>
          ) : tarif.surDevis ? (
            <div className="rounded-sm bg-sand p-6">
              <p className="text-base leading-relaxed text-navy">
                Au-delà de {MAX_ETP_SELF_SERVICE} ETP, nous établissons une offre
                sur devis, adaptée à votre organisation.
              </p>
              <Link
                href="/contact?sujet=licence-institutionnelle"
                className="mt-4 inline-flex items-center gap-1.5 rounded-sm text-xs font-semibold uppercase tracking-[0.15em] text-emerald-ink transition-colors hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald"
              >
                Demander une offre →
              </Link>
            </div>
          ) : (
            <dl>
              <div className="flex items-baseline justify-between gap-4 pb-4">
                <dt className="text-sm text-ink/70">ETP retenus</dt>
                <dd className="text-right font-serif text-xl text-navy tabular-nums">
                  {tarif.etpRetenus}
                </dd>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-sm bg-navy px-5 py-5 text-white">
                <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald">
                  Prix annuel
                </dt>
                <dd className="font-serif text-4xl tabular-nums">
                  {formaterMontant(tarif.prixAnnuel)}&nbsp;CHF
                </dd>
              </div>

              <div className="flex items-baseline justify-between gap-4 border-b border-navy/10 py-4">
                <dt className="text-sm text-ink/70">Équivalent</dt>
                <dd className="text-right text-sm text-navy">
                  {tarif.minimumApplique
                    ? "Minimum annuel par établissement"
                    : `${formaterMontant(PRICE_PER_ETP_MONTH)} CHF par ETP et par mois`}
                </dd>
              </div>

              <div className="flex items-start justify-between gap-4 py-4">
                <dt className="flex items-center gap-2 text-sm text-ink/70">
                  <PenLine aria-hidden className="h-4 w-4 text-emerald-ink" />
                  Formation signature
                </dt>
                <dd className="text-right text-sm font-semibold text-navy">
                  {tarif.signatureIncluse
                    ? "Incluse"
                    : "En option, sur devis"}
                </dd>
              </div>
              {!tarif.signatureIncluse && (
                <p className="text-xs leading-relaxed text-ink/70">
                  Incluse dès {SIGNATURE_MIN_ETP} ETP retenus.
                </p>
              )}
            </dl>
          )}
        </div>
      </div>

      <div className="mt-8 border-t border-navy/10 pt-6">
        <p className="font-serif text-lg text-navy">
          Ce que couvre la licence
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {COUVERTURE.map((ligne) => (
            <li
              key={ligne}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/75"
            >
              <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-emerald-ink" />
              <span>{ligne}</span>
            </li>
          ))}
          <li className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/75">
            <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-emerald-ink" />
            <span>
              Votre formation signature, incluse dès {SIGNATURE_MIN_ETP} ETP
            </span>
          </li>
        </ul>
      </div>
    </div>
  )
}
