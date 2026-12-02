import { benefices } from "@/components/direction-bloc"
import { Container, Eyebrow, H2, H3, Section, Souligne } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"

/** Suivez, attestez, pilotez — version éditoriale de DirectionBloc (fond cream). */
export function Direction() {
  return (
    <Section fond="cream">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Eyebrow>Pour les directions et coordinateur·trices</Eyebrow>
              <H2 className="mt-6">
                <Souligne texte="Suivez, attestez, pilotez" mot="pilotez" />
              </H2>
              <p className="mt-6 text-lg leading-relaxed text-ink/80">
                LEARNA ne se limite pas à la formation individuelle. Il vous donne les outils pour
                démontrer que vos équipes partagent une base commune.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {benefices.map((b, i) => (
              <Reveal key={i} delai={(i % 2) * 120}>
                <div className="h-full rounded-md bg-sand p-8">
                  <b.icon aria-hidden="true" className="h-6 w-6 text-emerald-ink" strokeWidth={1.5} />
                  <H3 className="mt-6 text-xl sm:text-xl">{b.titre}</H3>
                  <p className="mt-3 leading-relaxed text-ink/75">{b.texte}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}
