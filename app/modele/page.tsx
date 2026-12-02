import type { Metadata } from "next"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { BackToTop } from "@/components/site/back-to-top"
import { Reveal } from "@/components/site/reveal"
import { Blob, ButtonLink, Container, H2, Section, Souligne } from "@/components/site/primitives"
import { Conception } from "@/components/site/sections/conception"
import { Pourquoi } from "@/components/site/sections/pourquoi"

export const metadata: Metadata = {
  title: "Notre approche : des formations co-construites avec le terrain | LEARNA",
  description:
    "Nos formations naissent de besoins réels, développées avec des professionnels du travail social. Une démarche ancrée dans la pratique, du besoin identifié à la formation disponible pour toute l'équipe.",
}

export default function ModelePage() {
  return (
    <main className="min-h-screen bg-cream">
      <SiteHeader />
      <Conception />
      <Pourquoi />
      <Section fond="cream" className="lg:py-28">
        <Blob className="-right-32 top-0 h-80 w-80 bg-emerald/20" />
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <H2>
              <Souligne texte={"Envie de découvrir nos formations\u00a0?"} mot="découvrir" />
            </H2>
            <p className="mt-6 text-lg text-ink/75">
              Toutes co-construites avec des professionnel·les du terrain.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <ButtonLink href="/formations" variante="navy">
                Voir les formations →
              </ButtonLink>
              <ButtonLink href="/contact" variante="outline">
                Demander une démonstration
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
