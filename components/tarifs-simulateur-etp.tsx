"use client"

import { useState } from "react"
import Link from "next/link"
import { Check, PenLine } from "lucide-react"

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
 * Ce que la licence couvre, rappelé sous le résultat. La ligne de la formation
 * signature est rendue à part, puisqu'elle dépend de l'effectif retenu.
 */
// Exporté pour la version éditoriale (components/site/tarifs).
export const COUVERTURE = [
  "L'accès de tous vos collaborateurs au catalogue, sans compte nominatif",
  "Les formations publiées pendant la durée de la licence",
  "Les attestations individuelles et le suivi pour la direction",
]

/**
 * Simulateur de la grille « 2 CHF par ETP et par mois », sur /tarifs.
 *
 * Remplace `TarifsCalculateur` (ancien barème, déprécié). Le calcul est local
 * et pur (`lib/pricing/tarifs`) : aucun appel réseau pour afficher un prix.
 *
 * Pas de champ « collaborateurs » ni de coût par personne estimé : la seule
 * formulation par collaborateur autorisée est « moins de 2 CHF par
 * collaborateur et par mois », qui se passe de calcul.
 */
export function TarifsSimulateurEtp() {
  // Saisie conservée en texte : elle accepte la virgule décimale et peut être
  // effacée sans être recalée à chaque frappe.
  const [saisie, setSaisie] = useState(String(ETP_EXEMPLE))

  const etp = lireEtp(saisie)
  const tarif = etp === null ? null : calculerTarifEtp(etp)

  return (
    <div className="rounded-2xl border border-[#1B2D5B]/10 bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-8 sm:grid-cols-2 sm:items-start">
        {/* Saisie */}
        <div>
          <label
            htmlFor="etp-etablissement"
            className="block text-sm font-medium text-[#1B2D5B]"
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
            className="mt-3 w-full rounded-lg border border-[#1B2D5B]/20 bg-white px-4 py-3 text-2xl font-bold text-[#1B2D5B] tabular-nums outline-none transition-colors focus:border-[#3DBFA0] focus:ring-2 focus:ring-[#3DBFA0]/30"
          />
          <p id="etp-aide" className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Total des ETP, toutes fonctions confondues, selon votre dernier
            rapport annuel ou votre budget.
          </p>
        </div>

        {/* Résultat */}
        <div aria-live="polite">
          {tarif === null ? (
            <div className="rounded-xl bg-[#F8FAFC] p-5">
              <p className="text-base leading-relaxed text-[#1B2D5B]">
                Indiquez un nombre d&apos;ETP supérieur à zéro.
              </p>
            </div>
          ) : tarif.surDevis ? (
            <div className="rounded-xl bg-[#F8FAFC] p-5">
              <p className="text-base leading-relaxed text-[#1B2D5B]">
                Au-delà de {MAX_ETP_SELF_SERVICE} ETP, nous établissons une offre
                sur devis, adaptée à votre organisation.
              </p>
              <Link
                href="/contact?sujet=licence-institutionnelle"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2ea88b] transition-colors hover:text-[#1B2D5B]"
              >
                Demander une offre →
              </Link>
            </div>
          ) : (
            <dl className="space-y-3">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-sm text-muted-foreground">ETP retenus</dt>
                <dd className="text-right text-base font-semibold text-[#1B2D5B] tabular-nums">
                  {tarif.etpRetenus}
                </dd>
              </div>

              <div className="flex items-baseline justify-between gap-4 rounded-lg bg-[#3DBFA0]/10 px-4 py-3">
                <dt className="text-sm font-semibold text-[#1B2D5B]">
                  Prix annuel
                </dt>
                <dd className="text-2xl font-bold text-[#1B2D5B] tabular-nums">
                  {formaterMontant(tarif.prixAnnuel)}&nbsp;CHF
                </dd>
              </div>

              <div className="flex items-baseline justify-between gap-4 border-t border-[#1B2D5B]/10 pt-3">
                <dt className="text-sm text-muted-foreground">Équivalent</dt>
                <dd className="text-right text-sm text-[#1B2D5B]">
                  {tarif.minimumApplique
                    ? "Minimum annuel par établissement"
                    : `${formaterMontant(PRICE_PER_ETP_MONTH)} CHF par ETP et par mois`}
                </dd>
              </div>

              <div className="flex items-start justify-between gap-4 border-t border-[#1B2D5B]/10 pt-3">
                <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                  <PenLine aria-hidden className="h-4 w-4 text-[#3DBFA0]" />
                  Formation signature
                </dt>
                <dd className="text-right text-sm font-semibold text-[#1B2D5B]">
                  {tarif.signatureIncluse
                    ? "Incluse"
                    : "En option, sur devis"}
                </dd>
              </div>
              {!tarif.signatureIncluse && (
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Incluse dès {SIGNATURE_MIN_ETP} ETP retenus.
                </p>
              )}
            </dl>
          )}
        </div>
      </div>

      <div className="mt-6 border-t border-[#1B2D5B]/10 pt-5">
        <p className="text-sm font-semibold text-[#1B2D5B]">
          Ce que couvre la licence
        </p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {COUVERTURE.map((ligne) => (
            <li
              key={ligne}
              className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
            >
              <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-[#3DBFA0]" />
              <span>{ligne}</span>
            </li>
          ))}
          <li className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
            <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-[#3DBFA0]" />
            <span>
              Votre formation signature, incluse dès {SIGNATURE_MIN_ETP} ETP
            </span>
          </li>
        </ul>
      </div>
    </div>
  )
}
