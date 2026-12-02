import type { Metadata } from "next"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { BackToTop } from "@/components/site/back-to-top"
import { Reveal } from "@/components/site/reveal"
import { Blob, ButtonLink, Container, H2, Section, Souligne } from "@/components/site/primitives"
import { Constat } from "@/components/site/sections/constat"
import { CommentCaMarche } from "@/components/site/sections/comment-ca-marche"
import { Direction } from "@/components/site/sections/direction"
import { FaqEditoriale } from "@/components/site/sections/faq"

export const metadata: Metadata = {
  title: "Former toutes vos équipes | LEARNA pour les institutions",
  description:
    "LEARNA aide les institutions du travail social à former l'ensemble de leurs collaborateurs, y compris les équipes de nuit et le personnel administratif, avec une licence annuelle simple.",
}

export default function InstitutionsPage() {
  return (
    <main className="min-h-screen bg-cream">
      <SiteHeader />
      <Constat />
      <CommentCaMarche />
      <Direction />
      <FaqEditoriale limit={4} fond="mist" />
      <Section fond="navy" className="lg:py-28">
        <Blob className="-left-40 -top-40 h-[28rem] w-[28rem] bg-emerald/15" />
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <H2 className="text-white">
              <Souligne texte={"Prêt à former toutes vos équipes\u00a0?"} mot="toutes vos équipes" />
            </H2>
            <p className="mt-6 text-lg text-white/75">Discutons de votre situation en 30 minutes.</p>
            <ButtonLink href="/contact" variante="emerald" className="mt-10">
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
