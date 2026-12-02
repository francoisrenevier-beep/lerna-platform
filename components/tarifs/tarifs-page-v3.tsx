import { BookOpen, CalendarCheck, Check, PenLine, ShieldCheck } from "lucide-react"

import { garanties } from "@/components/tarifs/tarifs-page-v2"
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
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { BackToTop } from "@/components/site/back-to-top"
import { Reveal } from "@/components/site/reveal"
import {
  Accent,
  Blob,
  ButtonLink,
  Container,
  H1,
  H2,
  H3,
  Placeholder,
  Section,
  Souligne,
} from "@/components/site/primitives"
import { SimulateurEtp } from "@/components/site/tarifs/simulateur"
import { SignatureTarifs } from "@/components/site/tarifs/signature"
import { QuestionsTarifs } from "@/components/site/tarifs/questions"

// Version éditoriale de `TarifsPageV2` : mêmes textes, mêmes valeurs (toutes
// issues de `lib/pricing/tarifs` et `content/site`), mêmes métadonnées
// (`metadataV2`, importé par la route). Le seul balisage reste le FAQPage émis
// par `QuestionsTarifs` à partir de `questionsLicenceV2`.

const PRIX_MENSUEL = formaterMontant(PRICE_PER_ETP_MONTH)

const exemple = calculerTarifEtp(ETP_EXEMPLE)

export function TarifsPageV3() {
  return (
    <main className="min-h-screen bg-cream">
      <SiteHeader />

      {/* 1 — Accroche */}
      <Section fond="cream" className="pb-20 pt-12 sm:pt-16 lg:pb-28 lg:pt-20">
        <Blob className="-right-40 -top-40 h-[34rem] w-[34rem] bg-emerald/25" />
        <Blob className="-bottom-48 -left-40 h-[28rem] w-[28rem] bg-mist/70" />
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <H1 className="text-balance">
                <Souligne texte="Votre licence annuelle, votre formation signature." mot="signature" />
              </H1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/80">
                Une licence annuelle, calculée sur l&apos;effectif de votre
                établissement. Elle ouvre le catalogue à l&apos;ensemble de vos
                collaborateurs et comprend, dès {SIGNATURE_MIN_ETP}&nbsp;ETP, votre
                formation signature, adaptée à vos pratiques.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <ButtonLink href="#tarif" variante="navy">
                  Calculer notre tarif
                </ButtonLink>
                <ButtonLink href="/contact?sujet=licence-institutionnelle" variante="outline">
                  Demander une proposition →
                </ButtonLink>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-5" delai={150}>
              <Placeholder className="mx-auto aspect-[3/4] w-full max-w-md lg:ml-auto lg:mr-0" />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* 2 — Les deux prestations. La formation signature reste l'argument
             principal : carte pleine, en premier. */}
      <Section fond="mist">
        <Container>
          <Reveal>
            <H2>
              <Souligne texte="Deux prestations, un seul contrat" mot="un seul contrat" />
            </H2>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <Reveal className="h-full">
              <div className="relative h-full overflow-hidden rounded-md bg-navy p-8 text-white shadow-soft sm:p-10">
                <Blob className="-right-20 -top-20 h-56 w-56 bg-emerald/20" />
                <PenLine aria-hidden className="relative h-6 w-6 text-emerald" strokeWidth={1.5} />
                <H3 className="relative mt-6 text-white">
                  Votre formation <Accent clair>signature</Accent>
                </H3>
                <p className="relative mt-4 leading-relaxed text-white/80">
                  Un module du catalogue retravaillé avec vos situations, votre
                  vocabulaire et vos références. Visible par vos seuls
                  collaborateurs. Une par année de licence, incluse dès{" "}
                  {SIGNATURE_MIN_ETP}&nbsp;ETP&nbsp;; en dessous, en option sur
                  devis.
                </p>
              </div>
            </Reveal>

            <Reveal className="h-full" delai={120}>
              <div className="h-full rounded-md bg-cream p-8 shadow-soft sm:p-10">
                <BookOpen aria-hidden className="h-6 w-6 text-emerald-ink" strokeWidth={1.5} />
                <H3 className="mt-6">
                  Le catalogue, pour <Accent>tout le monde</Accent>
                </H3>
                <p className="mt-4 leading-relaxed text-ink/75">
                  Tous vos collaborateurs y accèdent, y compris les équipes de
                  nuit, l&apos;intendance, l&apos;administration, les apprentis,
                  les stagiaires et les remplaçants. Sans compte nominatif à gérer.
                </p>
              </div>
            </Reveal>
          </div>

          <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
            {garanties.map((garantie) => (
              <li key={garantie} className="flex items-start gap-3 border-t border-navy/15 pt-4">
                <Check aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-emerald-ink" />
                <span className="text-ink/80">{garantie}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 3 — Le tarif */}
      <Section fond="cream" id="tarif" className="scroll-mt-24">
        <Blob className="-left-48 top-1/4 h-[30rem] w-[30rem] bg-emerald/10" />
        <Container className="max-w-5xl">
          <Reveal>
            <H2>
              <Souligne texte="Un tarif unique" mot="unique" />
            </H2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/80">
              Le même calcul s&apos;applique à tous les établissements, sans palier
              ni condition particulière.
            </p>
          </Reveal>

          {/* Le tarif, énoncé en entier : le minimum n'est jamais lu seul. */}
          <Reveal>
            <div className="mt-12 rounded-md bg-sand px-6 py-10 text-center sm:px-10">
              <p className="font-serif text-5xl text-navy tabular-nums sm:text-6xl">
                {PRIX_MENSUEL}&nbsp;CHF
                <span className="mt-2 block font-sans text-lg text-ink/75 sm:ml-3 sm:mt-0 sm:inline sm:text-xl">
                  par ETP et par mois
                </span>
              </p>
              <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-ink/75 sm:text-base">
                Soit {formaterMontant(PRICE_PER_ETP_YEAR)}&nbsp;CHF par ETP et par
                an, avec un minimum de {formaterMontant(MIN_ANNUAL_PRICE)}&nbsp;CHF
                par an et par établissement.
              </p>
            </div>
          </Reveal>

          <p className="mt-8 text-lg leading-relaxed text-navy">{grilleTarifaire.assiette}</p>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">{grilleTarifaire.assietteDetail}</p>

          <div className="mt-12">
            <SimulateurEtp />
          </div>

          {/* Garantie et stabilité : visibles sans ouvrir la FAQ, parce que
              Radix ne monte pas le contenu d'un accordéon fermé. */}
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="rounded-md bg-sand p-7">
              <div className="flex items-center gap-3">
                <ShieldCheck aria-hidden className="h-5 w-5 shrink-0 text-emerald-ink" />
                <h3 className="font-serif text-xl font-normal text-navy">
                  Tarif garanti {PRICE_GUARANTEE_YEARS === 3 ? "trois" : PRICE_GUARANTEE_YEARS} ans
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">{grilleTarifaire.garantie}</p>
            </div>
            <div className="rounded-md bg-sand p-7">
              <div className="flex items-center gap-3">
                <CalendarCheck aria-hidden className="h-5 w-5 shrink-0 text-emerald-ink" />
                <h3 className="font-serif text-xl font-normal text-navy">Un effectif stable</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">{grilleTarifaire.stabilite}</p>
            </div>
          </div>

          {/* Exemple chiffré, calculé par le module : il ne peut pas diverger
              du simulateur. */}
          {!exemple.surDevis && (
            <div className="relative mt-6 overflow-hidden rounded-md bg-navy-deep p-7 text-white sm:p-10">
              <Blob className="-right-20 -top-20 h-56 w-56 bg-emerald/20" />
              <p className="relative flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
                <span aria-hidden="true" className="inline-block h-px w-6 bg-current" />
                Exemple
              </p>
              <p className="relative mt-4 font-serif text-xl italic leading-relaxed sm:text-2xl">
                Un établissement de {ETP_EXEMPLE}&nbsp;ETP est compté{" "}
                {exemple.etpRetenus}&nbsp;ETP, soit{" "}
                <span className="not-italic tabular-nums text-emerald">
                  {formaterMontant(exemple.prixAnnuel)}&nbsp;CHF
                </span>{" "}
                par an, formation signature incluse.
              </p>
              <p className="relative mt-4 text-sm text-white/70">
                {exemple.etpRetenus}&nbsp;×&nbsp;
                {formaterMontant(PRICE_PER_ETP_YEAR)}&nbsp;CHF&nbsp;=&nbsp;
                {formaterMontant(exemple.prixAnnuel)}&nbsp;CHF, soit{" "}
                {grilleTarifaire.parCollaborateur}.
              </p>
            </div>
          )}

          <p className="mt-8 text-sm text-ink/70">{grilleTarifaire.devis}</p>

          {/* Conditions : des règles, pas des arguments. */}
          <div className="mt-14 border-t border-navy/15 pt-12">
            <H3>Conditions</H3>
            <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {conditionsLicenceV2.map((condition) => (
                <div key={condition.id}>
                  <dt className="text-sm font-semibold text-navy">{condition.titre}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-ink/75">{condition.texte}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </Section>

      {/* 4 — Votre formation signature */}
      <SignatureTarifs />

      {/* 5 — Questions sur la licence */}
      <QuestionsTarifs />

      {/* 6 — Appel à l'action */}
      <Section fond="navy" className="bg-navy-deep lg:py-28">
        <Blob className="-right-32 -top-32 h-80 w-80 bg-emerald/20" />
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <H2 className="text-balance text-white">
              <Souligne texte={"Un sujet en tête pour votre formation signature\u00a0?"} mot="signature" />
            </H2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
              Dites-nous lequel. Vous recevez une proposition chiffrée pour votre
              établissement et une première esquisse de ce que cette formation
              pourrait couvrir.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <ButtonLink href="/contact?sujet=licence-institutionnelle" variante="emerald">
                Recevoir une proposition →
              </ButtonLink>
              <ButtonLink href="/formations-ressources" variante="outline-clair">
                Voir les formations
              </ButtonLink>
            </div>
            <p className="mt-6 text-sm text-white/70">Réponse sous 48h ouvrables.</p>
          </Reveal>
        </Container>
      </Section>

      <SiteFooter />
      <BackToTop />
    </main>
  )
}
