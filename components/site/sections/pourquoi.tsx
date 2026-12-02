import { cartes } from "@/components/pourquoi-lerna"
import { Blob, Container, H2, H3, Section, Souligne } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"

/** Pourquoi Learna ? — version éditoriale de PourquoiLerna (fond navy). */
export function Pourquoi() {
  return (
    // L'ancre #institutions est conservée.
    <Section fond="navy" id="institutions">
      <Blob className="-left-40 -top-40 h-[30rem] w-[30rem] bg-emerald/15" />
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <H2 className="text-white">
            <Souligne texte={"Pourquoi Learna\u00a0?"} mot="Learna" />
          </H2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/75">
            Une plateforme conçue pour les réalités du secteur social
          </p>
        </Reveal>

        <Reveal className="mt-16 grid gap-px overflow-hidden rounded-md bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {cartes.map((carte, i) => (
            <div key={i} className="bg-navy">
              <div className="h-full p-8">
                <carte.icon aria-hidden="true" className="h-6 w-6 text-emerald" strokeWidth={1.5} />
                <H3 className="mt-6 text-xl text-white sm:text-xl">{carte.titre}</H3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{carte.texte}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </Container>
    </Section>
  )
}
