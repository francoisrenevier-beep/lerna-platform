import type { Metadata } from "next"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { BackToTop } from "@/components/site/back-to-top"
import { Reveal } from "@/components/site/reveal"
import {
  Blob,
  ButtonLink,
  Container,
  Eyebrow,
  H1,
  H2,
  Placeholder,
  Section,
  Souligne,
} from "@/components/site/primitives"
import { Constat } from "@/components/site/sections/constat"
import { CommentCaMarche } from "@/components/site/sections/comment-ca-marche"
import { Direction } from "@/components/site/sections/direction"
import { Conception } from "@/components/site/sections/conception"
import { Partenariat } from "@/components/site/sections/partenariat"
import { Pourquoi } from "@/components/site/sections/pourquoi"
import { Temoignages } from "@/components/site/sections/temoignages"

export const metadata: Metadata = {
  title: "La solution | LEARNA",
  description:
    "Découvrez LEARNA : une plateforme de formation continue conçue pour les institutions du travail social. Des parcours ancrés dans la pratique, accessibles à toute l'équipe, à tout moment.",
}

export default function LaSolutionPage() {
  return (
    <main className="min-h-screen bg-cream">
      <SiteHeader />

      {/* Intro — patron 1 */}
      <Section fond="cream" className="pb-20 pt-12 sm:pt-16 lg:pb-28 lg:pt-20">
        <Blob className="-right-40 -top-40 h-[34rem] w-[34rem] bg-emerald/25" />
        <Blob className="-bottom-48 -left-40 h-[28rem] w-[28rem] bg-mist/70" />
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <Eyebrow>LEARNA : Formation continue e-learning</Eyebrow>
              <H1 className="mt-8 text-balance">
                <Souligne texte="Former les équipes, élargir les regards" mot="regards" />
              </H1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/80">
                LEARNA propose aux institutions sociales et médico-sociales une plateforme de formation
                en ligne pensée pour le terrain : des parcours courts, concrets, accessibles à
                l&apos;ensemble des collaborateurs, y compris ceux en périphérie des plans de
                formation habituels.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <ButtonLink href="/contact" variante="navy">
                  Demander une démonstration →
                </ButtonLink>
                <ButtonLink href="/tarifs" variante="outline">
                  Voir les tarifs
                </ButtonLink>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-5" delai={150}>
              <Placeholder className="mx-auto aspect-[3/4] w-full max-w-md lg:ml-auto lg:mr-0" />
            </Reveal>
          </div>
        </Container>
      </Section>

      <Constat />
      <CommentCaMarche />
      <Direction />
      <Conception />
      <Partenariat />
      <Pourquoi />
      <Temoignages />

      {/* CTA final */}
      <Section fond="cream" className="lg:py-28">
        <Blob className="-right-32 top-0 h-80 w-80 bg-emerald/20" />
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <H2>
              <Souligne texte={"Prêt à découvrir LEARNA\u00a0?"} mot="découvrir" />
            </H2>
            <p className="mt-6 text-lg text-ink/75">
              Rencontrons-nous 30 minutes pour explorer comment LEARNA s&apos;intègre à votre institution.
            </p>
            <ButtonLink href="/contact" variante="navy" className="mt-10">
              Demander une démonstration →
            </ButtonLink>
          </Reveal>
        </Container>
      </Section>

      <SiteFooter />
      <BackToTop />
    </main>
  )
}
