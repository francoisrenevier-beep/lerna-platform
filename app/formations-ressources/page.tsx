import type { Metadata } from "next"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { BackToTop } from "@/components/site/back-to-top"
import { Reveal } from "@/components/site/reveal"
import {
  Blob,
  ButtonLink,
  Container,
  H1,
  H2,
  H3,
  Section,
  Souligne,
} from "@/components/site/primitives"
import { CarteFormation } from "@/components/site/carte-formation"
import { DOMAINES_VITRINE } from "@/components/vitrine/domaines"
import { getFormationsPubliees, type FormationPublique } from "@/lib/catalogue-public"

export const metadata: Metadata = {
  title: "Formations & ressources | LEARNA",
  description:
    "Le catalogue LEARNA pour les institutions sociales et médico-sociales : des formations en ligne conçues pour l'ensemble des équipes, du champ éducatif à la veille de nuit, à l'intendance et à l'administration.",
}

/**
 * Régénération horaire : une formation publiée depuis l'admin apparaît sur le
 * site vitrine sans redéploiement.
 */
export const revalidate = 3600

// ─── Ressources ──────────────────────────────────────────────────────────────

const RESSOURCES = [
  {
    titre: "Fiches mémo",
    texte:
      "Une synthèse par module, à relire avant une situation ou à poser sur la table d'un colloque. Les repères essentiels tiennent sur une page.",
  },
  {
    titre: "Outils terrain",
    texte:
      "Grilles d'observation, trames d'entretien, supports de transmission. Des documents pensés pour être utilisés tels quels dans le quotidien de l'institution.",
  },
  {
    titre: "Références officielles",
    texte:
      "Textes légaux suisses, recommandations et publications de référence, rassemblés et situés dans leur contexte d'application.",
  },
]

// ─── Séquence pédagogique ────────────────────────────────────────────────────

const SEQUENCE = [
  {
    etape: "Éveiller",
    texte:
      "Une sensibilisation courte, accessible sans prérequis, qui donne à toute l'équipe le même point de départ.",
  },
  {
    etape: "Approfondir",
    texte:
      "Le passage des repères à la pratique : lire les situations, ajuster sa posture, comprendre ce qui se joue.",
  },
  {
    etape: "Se spécialiser",
    texte:
      "Les questions complexes, les dilemmes et les responsabilités qui incombent aux professionnels expérimentés et aux cadres.",
  },
]

// ─── Page ────────────────────────────────────────────────────────────────────

export default async function FormationsRessourcesPage() {
  const formations = await getFormationsPubliees()

  // Regroupement dans l'ordre défini par DOMAINES_VITRINE. Un domaine sans
  // formation publiée n'est pas rendu.
  const groupes = DOMAINES_VITRINE.map((domaine) => ({
    domaine,
    formations: formations.filter((f) => f.domaine === domaine.value),
  })).filter((groupe) => groupe.formations.length > 0)

  // Formations dont le domaine n'est pas répertorié : elles restent visibles
  // plutôt que d'être silencieusement perdues.
  const horsDomaine = formations.filter(
    (f) => !DOMAINES_VITRINE.some((d) => d.value === f.domaine),
  )

  // Le total des modules n'est affiché que s'il est exact : dès qu'un
  // décompte est indisponible, la métrique est omise plutôt que sous-évaluée.
  const totalModules = formations.every((f) => f.nbModules !== null)
    ? formations.reduce((somme, f) => somme + (f.nbModules ?? 0), 0)
    : null

  const chiffres: { valeur: string; libelle: string }[] = [
    {
      valeur: String(formations.length),
      libelle: formations.length > 1 ? "formations publiées" : "formation publiée",
    },
  ]
  if (totalModules !== null) {
    chiffres.push({ valeur: String(totalModules), libelle: "modules de formation" })
  }
  if (groupes.length > 0) {
    chiffres.push({
      valeur: String(groupes.length),
      libelle: groupes.length > 1 ? "domaines représentés" : "domaine représenté",
    })
  }

  return (
    <main className="min-h-screen bg-cream">
      <SiteHeader />

      {/* a. Titre et chapô */}
      <Section fond="cream" className="pb-20 pt-12 sm:pt-16 lg:pb-24 lg:pt-20">
        <Blob className="-right-40 -top-40 h-[34rem] w-[34rem] bg-emerald/25" />
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
            <Reveal className="lg:col-span-6">
              <H1>
                <Souligne texte="Formations & ressources" mot="ressources" />
              </H1>
            </Reveal>
            <Reveal className="lg:col-span-6" delai={100}>
              <p className="text-lg leading-relaxed text-ink/80">
                Le catalogue s&apos;adresse à l&apos;ensemble des personnes qui composent une
                institution, équipes éducatives, veille de nuit, intendance, administration.
                L&apos;enjeu n&apos;est pas de former quelques spécialistes, mais d&apos;installer une
                culture commune : des repères partagés, un même vocabulaire, une lecture des
                situations qui ne s&apos;arrête pas aux frontières des fonctions.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {formations.length === 0 ? (
        /* g. État vide */
        <Section fond="sand" className="lg:py-24">
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-serif text-xl italic leading-relaxed text-navy">
                Le catalogue n&apos;est momentanément pas consultable. Nous vous invitons à
                revenir un peu plus tard, ou à nous écrire si vous souhaitez en connaître le
                contenu dès maintenant.
              </p>
              <ButtonLink href="/contact" variante="outline" className="mt-10">
                Nous contacter
              </ButtonLink>
            </div>
          </Container>
        </Section>
      ) : (
        <>
          {/* b. Bandeau de chiffres */}
          <section className="bg-cream pb-16 text-ink">
            <Container>
              <dl className="grid grid-cols-1 gap-10 border-t border-navy/15 pt-12 sm:grid-cols-3">
                {chiffres.map((chiffre) => (
                  <div key={chiffre.libelle}>
                    <dt className="sr-only">{chiffre.libelle}</dt>
                    <dd className="flex items-baseline gap-4">
                      <span className="block font-serif text-6xl leading-none text-navy tabular-nums">
                        {chiffre.valeur}
                      </span>
                      <span className="block text-sm text-ink/75">{chiffre.libelle}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Container>
          </section>

          {/* c. Grille groupée par domaine */}
          <Section fond="cream" className="pt-8 sm:pt-10 lg:pt-12">
            <Container className="space-y-20">
              {groupes.map(({ domaine, formations: liste }) => (
                <GroupeDomaine key={domaine.value} titre={domaine.label} formations={liste} />
              ))}
              {horsDomaine.length > 0 && (
                <GroupeDomaine titre="Autres formations" formations={horsDomaine} />
              )}
            </Container>
          </Section>
        </>
      )}

      {/* d. Ressources */}
      <Section fond="mist">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <H2>
                <Souligne texte="La bibliothèque de ressources" mot="ressources" />
              </H2>
            </Reveal>
            <Reveal className="lg:col-span-7" delai={100}>
              <p className="text-lg leading-relaxed text-ink/80 lg:pt-3">
                Chaque formation s&apos;accompagne de documents qui restent disponibles une fois le
                module terminé. Ils prolongent la formation dans la pratique et restent un appui pour
                les équipes, bien après la session.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {RESSOURCES.map((ressource, i) => (
              <Reveal key={ressource.titre} delai={i * 120}>
                <div className="h-full rounded-md bg-cream p-8 shadow-soft">
                  <span aria-hidden="true" className="block h-px w-10 bg-emerald" />
                  <H3 className="mt-6">{ressource.titre}</H3>
                  <p className="mt-4 text-sm leading-relaxed text-ink/75">{ressource.texte}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* e. Positionnement */}
      <Section fond="navy">
        <Blob className="-left-40 -top-40 h-[30rem] w-[30rem] bg-emerald/15" />
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <H2 className="text-white">
              <Souligne texte="Un complément à la formation présentielle" mot="complément" />
            </H2>
            <p className="mt-6 text-lg leading-relaxed text-white/75">
              LEARNA ne remplace pas les journées de formation, la supervision ni l&apos;analyse de
              pratique. La plateforme prend en charge ce que le présentiel peine à couvrir : donner
              à toute une équipe, y compris aux fonctions rarement inscrites aux plans de formation,
              les mêmes repères de départ, pour que le temps passé ensemble serve au travail
              clinique plutôt qu&apos;à la mise à niveau.
            </p>
          </Reveal>

          <ol className="mt-16 grid gap-6 md:grid-cols-3">
            {SEQUENCE.map((etape, i) => (
              <li key={etape.etape}>
                <Reveal delai={i * 120} className="h-full">
                  <div className="h-full rounded-md bg-cream p-8 text-ink shadow-soft">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-ink">
                      Étape {i + 1}
                    </span>
                    <H3 className="mt-4">{etape.etape}</H3>
                    <p className="mt-4 text-sm leading-relaxed text-ink/75">{etape.texte}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* f. Demande de démonstration */}
      <Section fond="cream" className="lg:py-28">
        <Container className="max-w-4xl">
          <Reveal>
            <div className="relative overflow-hidden rounded-md bg-navy-deep px-8 py-12 text-center shadow-soft sm:px-12">
              <Blob className="-right-20 -top-20 h-64 w-64 bg-emerald/20" />
              <p className="relative font-serif text-2xl text-white sm:text-3xl">
                Votre institution n&apos;a pas encore de licence&nbsp;?
              </p>
              <p className="relative mt-4 text-white/75">
                Demandez une démonstration, nous vous présentons la plateforme en 30 minutes.
              </p>
              <ButtonLink href="/contact" variante="emerald" className="relative mt-8">
                Demander une démonstration →
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </Section>

      <SiteFooter />
      <BackToTop />
    </main>
  )
}

// ─── Groupe de domaine ───────────────────────────────────────────────────────

function GroupeDomaine({
  titre,
  formations,
}: {
  titre: string
  formations: FormationPublique[]
}) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-navy/15 pb-5">
        <H2 className="text-3xl sm:text-4xl">{titre}</H2>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-ink">
          {formations.length} formation{formations.length > 1 ? "s" : ""}
        </span>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {formations.map((formation) => (
          <CarteFormation key={formation.slug} formation={formation} />
        ))}
      </div>
    </div>
  )
}
