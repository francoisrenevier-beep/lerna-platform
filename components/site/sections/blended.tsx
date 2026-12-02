import { blendedLearning } from "@/content/site"
import { Container, H2, H3, Section, Souligne } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"

/** Avant / pendant / après — version éditoriale de BlendedLearning (fond cream). */
export function Blended() {
  return (
    <Section fond="cream">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <H2>
              <Souligne texte={blendedLearning.titre} mot="présentiel" />
            </H2>
          </Reveal>
          <Reveal className="lg:col-span-7" delai={100}>
            <p className="text-lg leading-relaxed text-ink/80 lg:pt-3">{blendedLearning.introduction}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {blendedLearning.colonnes.map((colonne, index) => (
            <Reveal key={index} delai={index * 120}>
              <div className="h-full rounded-md bg-sand p-8 sm:p-10">
                <span aria-hidden="true" className="block h-px w-10 bg-emerald" />
                <H3 className="mt-6">{colonne.titre}</H3>
                <p className="mt-4 leading-relaxed text-ink/75">{colonne.texte}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}
