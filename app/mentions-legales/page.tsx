import type { Metadata } from "next"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { BackToTop } from "@/components/site/back-to-top"
import { Blob, Container, H1, Section, Souligne } from "@/components/site/primitives"

export const metadata: Metadata = {
  title: "Mentions légales | LEARNA",
  description: "Mentions légales et informations juridiques de la plateforme LEARNA.",
}

// Rubrique : titre à gauche, texte à droite, séparées par un filet.
function Rubrique({ titre, children }: { titre: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-3 border-t border-navy/15 py-8 sm:grid-cols-12 sm:gap-8">
      <h2 className="font-serif text-xl font-normal text-navy sm:col-span-4">{titre}</h2>
      <div className="leading-relaxed text-ink/80 sm:col-span-8">{children}</div>
    </div>
  )
}

export default function MentionsLegalesPage() {
  return (
    <main className="min-h-screen bg-cream">
      <SiteHeader />
      <Section fond="cream" className="pt-12 sm:pt-16 lg:pt-20">
        <Blob className="-right-40 -top-40 h-[30rem] w-[30rem] bg-emerald/20" />
        <Container className="max-w-4xl">
          <H1 className="sm:text-6xl">
            <Souligne texte="Mentions légales" mot="légales" />
          </H1>
          <div className="mt-14 border-b border-navy/15">
            <Rubrique titre="Éditeur">
              <p>
                Learna<br />
                Suisse romande<br />
                contact@learna.ch
              </p>
            </Rubrique>
            <Rubrique titre="Hébergement">
              <p>Cette plateforme est hébergée sur des infrastructures sécurisées.</p>
            </Rubrique>
            <Rubrique titre="Propriété intellectuelle">
              <p>
                L&apos;ensemble des contenus présents sur la plateforme LEARNA (textes, formations,
                ressources) est la propriété exclusive de Learna. Toute reproduction, même partielle,
                est interdite sans autorisation préalable.
              </p>
            </Rubrique>
            <Rubrique titre="Protection des données">
              <p>
                Les données personnelles collectées dans le cadre de l&apos;utilisation de la
                plateforme sont traitées conformément à la loi fédérale sur la protection des données
                (LPD) et au Règlement général sur la protection des données (RGPD).
              </p>
            </Rubrique>
          </div>
        </Container>
      </Section>
      <SiteFooter />
      <BackToTop />
    </main>
  )
}
