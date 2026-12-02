import type { Metadata } from "next"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { BackToTop } from "@/components/site/back-to-top"
import { Reveal } from "@/components/site/reveal"
import {
  Blob,
  ButtonLink,
  CardLink,
  Container,
  H2,
  Section,
  Souligne,
} from "@/components/site/primitives"
import { HeroAccueil } from "@/components/site/sections/hero-accueil"
import { StatsBandeau } from "@/components/site/sections/stats-bandeau"
import { Constat } from "@/components/site/sections/constat"
import { CommentCaMarche } from "@/components/site/sections/comment-ca-marche"
import { Blended } from "@/components/site/sections/blended"
import { FormationSignaturePhare } from "@/components/site/sections/formation-signature-phare"
import { Temoignages } from "@/components/site/sections/temoignages"

export const metadata: Metadata = {
  title: "Learna | Formation continue pour les institutions sociales et médico-sociales",
  description:
    "Learna propose aux institutions sociales et médico-sociales de Suisse romande une plateforme de formation continue en ligne, accessible à l'ensemble des collaborateurs : handicap, pédagogie spécialisée, accompagnement, éthique.",
}

// Le bandeau de chiffres lit la base à chaque revalidation. Une heure de cache :
// une personne qui termine un module apparaît dans le bandeau au plus tard une
// heure après. Le cache d'un jour précédent rendait le chiffre inerte à l'usage
// — on ne voyait jamais l'effet d'une nouvelle inscription le jour même.
export const revalidate = 3600

export default function Home() {
  return (
    <main className="min-h-screen bg-cream">
      <SiteHeader />
      <HeroAccueil />
      <StatsBandeau />
      <Constat />
      <CommentCaMarche />
      <Blended />

      {/* Formations — section prose */}
      <Section fond="sand">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <H2>
                <Souligne texte="Des formations ancrées dans le travail social" mot="ancrées" />
              </H2>
            </Reveal>
            <Reveal className="lg:col-span-7" delai={100}>
              <p className="text-lg leading-relaxed text-ink/80 lg:pt-3">
                Nos formations explorent les réalités du travail social, de l&apos;accompagnement
                du handicap à l&apos;éthique de l&apos;intervention, et bien au-delà. Le catalogue
                s&apos;enrichit régulièrement, au fil des besoins identifiés sur le terrain. Chaque
                formation part d&apos;une question concrète et se construit avec un·e
                professionnel·le qui exerce dans ce champ, pour rester au plus près de la pratique.
              </p>
              <CardLink href="/formations-ressources" className="mt-8">
                {"Découvrir l'ensemble des formations →"}
              </CardLink>
            </Reveal>
          </div>
        </Container>
      </Section>

      <FormationSignaturePhare />

      <Temoignages />

      {/* Teaser licences */}
      <Section fond="navy" className="lg:py-28">
        <Blob className="-left-40 -top-40 h-[28rem] w-[28rem] bg-emerald/15" />
        <Blob className="-bottom-48 -right-32 h-[26rem] w-[26rem] bg-white/5" />
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <H2 className="text-white">
              <Souligne texte="Une licence pour tous vos collaborateurs" mot="tous" />
            </H2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/75">
              Un tarif annuel unique, accès illimité pour l&apos;ensemble de vos collaborateurs,
              nouvelles formations comprises.
            </p>
            <ButtonLink href="/tarifs" variante="emerald" className="mt-10">
              Voir les tarifs →
            </ButtonLink>
          </Reveal>
        </Container>
      </Section>

      {/* CTA contact */}
      <Section fond="cream" className="lg:py-28">
        <Blob className="-right-32 top-0 h-80 w-80 bg-emerald/20" />
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <H2>
              <Souligne texte={"Vous souhaitez en savoir plus\u00a0?"} mot="savoir plus" />
            </H2>
            <p className="mt-6 text-lg text-ink/75">
              Découvrez LEARNA en 30 minutes avec l&apos;un de nos responsables.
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
