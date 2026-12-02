import { parcoursPartenariat } from "@/content/site"
import { ButtonLink, Container, H2, Section, Souligne } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"

/** Parcours en partenariat — version éditoriale de ParcoursPartenariat (fond cream). */
export function Partenariat() {
  return (
    <Section fond="cream">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <H2 className="lg:sticky lg:top-32">
              <Souligne texte={parcoursPartenariat.titre} mot="votre institution" />
            </H2>
          </Reveal>
          <Reveal className="lg:col-span-7" delai={100}>
            <div className="space-y-6 text-lg leading-relaxed text-ink/80 lg:pt-3">
              {parcoursPartenariat.paragraphes.map((paragraphe, index) => (
                <p key={index}>{paragraphe}</p>
              ))}
            </div>
            <ButtonLink href={parcoursPartenariat.cta.href} variante="outline" className="mt-10 sm:whitespace-normal">
              {parcoursPartenariat.cta.libelle}
            </ButtonLink>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
