import type { Metadata } from "next"
import Link from "next/link"
import { BookOpen, CalendarCheck, Check, PenLine, ShieldCheck } from "lucide-react"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { TarifsSimulateurEtp } from "@/components/tarifs-simulateur-etp"
import { TarifsFormationSignatureV2 } from "@/components/tarifs-formation-signature-v2"
import { TarifsQuestionsV2 } from "@/components/tarifs-questions-v2"
import { conditionsLicenceV2, grilleTarifaire } from "@/content/site"
import {
  calculerTarifEtp,
  ETP_EXEMPLE,
  formaterMontant,
  MIN_ANNUAL_PRICE,
  PRICE_GUARANTEE_YEARS,
  PRICE_PER_ETP_MONTH,
  PRICE_PER_ETP_YEAR,
  SIGNATURE_MIN_ETP,
} from "@/lib/pricing/tarifs"

// Copie enrichie de `TarifsPageV1` (ancien barème, déprécié), adossée à la
// grille « 2 CHF par ETP et par mois » de `lib/pricing/tarifs`.
//
// Pas de données structurées Offer/Product : le tarif dépend de l'effectif de
// l'établissement. Le seul balisage de la page est le FAQPage émis par
// `TarifsQuestionsV2`, construit à partir de la liste effectivement rendue.

const PRIX_MENSUEL = formaterMontant(PRICE_PER_ETP_MONTH)

export const metadataV2: Metadata = {
  title:
    "Tarifs : Learna, formation continue pour les institutions sociales et médico-sociales",
  description: `Licence annuelle Learna : ${PRIX_MENSUEL} CHF par ETP et par mois, minimum ${formaterMontant(MIN_ANNUAL_PRICE)} CHF par an. Le catalogue pour tous vos collaborateurs et, dès ${SIGNATURE_MIN_ETP} ETP, votre formation signature. Tarif par ETP garanti trois ans.`,
}

// Exporté pour la version éditoriale (components/site/tarifs).
export const garanties = [
  "Nouvelles formations comprises",
  "Attestations individuelles",
  "Suivi institutionnel pour la direction",
  "Aucune licence nominative",
]

const exemple = calculerTarifEtp(ETP_EXEMPLE)

export function TarifsPageV2() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* 1 — Accroche */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#3DBFA0]/[0.08] to-background py-16 sm:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-[-8%] h-80 w-80 rounded-full bg-[#3DBFA0]/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 left-[-6%] h-72 w-72 rounded-full bg-[#1B2D5B]/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-pretty text-3xl font-bold tracking-tight text-[#1B2D5B] sm:text-4xl lg:text-5xl">
            Votre licence annuelle, votre formation signature.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Une licence annuelle, calculée sur l&apos;effectif de votre
            établissement. Elle ouvre le catalogue à l&apos;ensemble de vos
            collaborateurs et comprend, dès {SIGNATURE_MIN_ETP}&nbsp;ETP, votre
            formation signature, adaptée à vos pratiques.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#tarif"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1B2D5B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B2D5B]/90"
            >
              Calculer notre tarif
            </Link>
            <Link
              href="/contact?sujet=licence-institutionnelle"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#1B2D5B]/20 px-6 py-3 text-sm font-semibold text-[#1B2D5B] transition-colors hover:border-[#1B2D5B]/40 hover:bg-[#1B2D5B]/[0.04]"
            >
              Demander une proposition →
            </Link>
          </div>
        </div>
      </section>

      {/* 2 — Les deux prestations. La formation signature reste l'argument
             principal de la page : accent émeraude, en premier. */}
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-[#1B2D5B] sm:text-3xl">
            Deux prestations, un seul contrat
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#3DBFA0]/40 bg-[#3DBFA0]/[0.08] p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#3DBFA0]/20">
                <PenLine aria-hidden className="h-6 w-6 text-[#1B2D5B]" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-[#1B2D5B]">
                Votre formation signature
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Un module du catalogue retravaillé avec vos situations, votre
                vocabulaire et vos références. Visible par vos seuls
                collaborateurs. Une par année de licence, incluse dès{" "}
                {SIGNATURE_MIN_ETP}&nbsp;ETP&nbsp;; en dessous, en option sur
                devis.
              </p>
            </div>

            <div className="rounded-2xl border border-[#1B2D5B]/10 bg-card p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B2D5B]/10">
                <BookOpen aria-hidden className="h-6 w-6 text-[#1B2D5B]" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-[#1B2D5B]">
                Le catalogue, pour tout le monde
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Tous vos collaborateurs y accèdent, y compris les équipes de
                nuit, l&apos;intendance, l&apos;administration, les apprentis,
                les stagiaires et les remplaçants. Sans compte nominatif à gérer.
              </p>
            </div>
          </div>

          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {garanties.map((garantie) => (
              <li key={garantie} className="flex items-start gap-2.5">
                <Check
                  aria-hidden
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#3DBFA0]"
                />
                <span className="text-muted-foreground">{garantie}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3 — Le tarif */}
      <section
        id="tarif"
        className="scroll-mt-40 border-y border-[#1B2D5B]/[0.06] bg-gradient-to-br from-[#3DBFA0]/[0.09] via-[#F8FAFC] to-[#1B2D5B]/[0.05] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-[#1B2D5B] sm:text-3xl">
            Un tarif unique
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Le même calcul s&apos;applique à tous les établissements, sans palier
            ni condition particulière.
          </p>

          {/* Le tarif, énoncé en entier : le minimum n'est jamais lu seul. */}
          <div className="mt-10 rounded-2xl border border-[#3DBFA0]/40 bg-white p-6 text-center sm:p-8">
            <p className="text-3xl font-bold text-[#1B2D5B] tabular-nums sm:text-4xl">
              {PRIX_MENSUEL}&nbsp;CHF
              <span className="ml-2 text-lg font-semibold text-muted-foreground sm:text-xl">
                par ETP et par mois
              </span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Soit {formaterMontant(PRICE_PER_ETP_YEAR)}&nbsp;CHF par ETP et par
              an, avec un minimum de {formaterMontant(MIN_ANNUAL_PRICE)}&nbsp;CHF
              par an et par établissement.
            </p>
          </div>

          <p className="mt-6 leading-relaxed text-[#1B2D5B]">
            {grilleTarifaire.assiette}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {grilleTarifaire.assietteDetail}
          </p>

          <div className="mt-10">
            <TarifsSimulateurEtp />
          </div>

          {/* Garantie et stabilité : visibles sans ouvrir la FAQ, parce que
              Radix ne monte pas le contenu d'un accordéon fermé. */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#1B2D5B]/10 bg-white p-6">
              <div className="flex items-center gap-3">
                <ShieldCheck aria-hidden className="h-5 w-5 shrink-0 text-[#3DBFA0]" />
                <h3 className="text-base font-semibold text-[#1B2D5B]">
                  Tarif garanti {PRICE_GUARANTEE_YEARS === 3 ? "trois" : PRICE_GUARANTEE_YEARS} ans
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {grilleTarifaire.garantie}
              </p>
            </div>
            <div className="rounded-2xl border border-[#1B2D5B]/10 bg-white p-6">
              <div className="flex items-center gap-3">
                <CalendarCheck aria-hidden className="h-5 w-5 shrink-0 text-[#3DBFA0]" />
                <h3 className="text-base font-semibold text-[#1B2D5B]">
                  Un effectif stable
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {grilleTarifaire.stabilite}
              </p>
            </div>
          </div>

          {/* Exemple chiffré, calculé par le module : il ne peut pas diverger
              du simulateur. */}
          {!exemple.surDevis && (
            <div className="mt-6 rounded-2xl bg-[#1B2D5B] p-6 text-white sm:p-7">
              <p className="text-sm font-semibold uppercase tracking-wide text-[#3DBFA0]">
                Exemple
              </p>
              <p className="mt-2 text-lg leading-relaxed">
                Un établissement de {ETP_EXEMPLE}&nbsp;ETP est compté{" "}
                {exemple.etpRetenus}&nbsp;ETP, soit{" "}
                <span className="font-bold tabular-nums">
                  {formaterMontant(exemple.prixAnnuel)}&nbsp;CHF
                </span>{" "}
                par an, formation signature incluse.
              </p>
              <p className="mt-2 text-sm text-white/70">
                {exemple.etpRetenus}&nbsp;×&nbsp;
                {formaterMontant(PRICE_PER_ETP_YEAR)}&nbsp;CHF&nbsp;=&nbsp;
                {formaterMontant(exemple.prixAnnuel)}&nbsp;CHF, soit{" "}
                {grilleTarifaire.parCollaborateur}.
              </p>
            </div>
          )}

          <p className="mt-8 text-sm text-muted-foreground">
            {grilleTarifaire.devis}
          </p>

          {/* Conditions : des règles, pas des arguments. Les mêmes textes
              alimentent la FAQ et son balisage FAQPage. */}
          <div className="mt-12 border-t border-[#1B2D5B]/10 pt-10">
            <h3 className="text-lg font-semibold text-[#1B2D5B]">Conditions</h3>
            <dl className="mt-6 grid gap-6 sm:grid-cols-2">
              {conditionsLicenceV2.map((condition) => (
                <div key={condition.id}>
                  <dt className="text-sm font-semibold text-[#1B2D5B]">
                    {condition.titre}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {condition.texte}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 4 — Votre formation signature */}
      <TarifsFormationSignatureV2 />

      {/* 5 — Questions sur la licence */}
      <TarifsQuestionsV2 />

      {/* 6 — Appel à l'action */}
      <section className="relative overflow-hidden bg-[#1B2D5B] py-16 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 right-[10%] h-64 w-64 rounded-full bg-[#3DBFA0]/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Un sujet en tête pour votre formation signature&nbsp;?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
            Dites-nous lequel. Vous recevez une proposition chiffrée pour votre
            établissement et une première esquisse de ce que cette formation
            pourrait couvrir.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/contact?sujet=licence-institutionnelle"
              className="inline-flex items-center gap-2 rounded-lg bg-[#3DBFA0] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3DBFA0]/90"
            >
              Recevoir une proposition →
            </Link>
            <Link
              href="/formations-ressources"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Voir les formations
            </Link>
          </div>

          <p className="mt-6 text-sm text-white/60">
            Réponse sous 48h ouvrables.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
