import { constat } from "@/content/site"
import { Blob, Container, Eyebrow, H2, Placeholder, Section, Souligne } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"

/**
 * Patron 2 — présentation (fond mist). Version éditoriale de DefiSection :
 * le constat à gauche du grand bloc, la réponse dans l'encadré sombre.
 */
export function Constat() {
  return (
    <Section fond="mist">
      <Blob className="-left-48 top-1/3 h-[30rem] w-[30rem] bg-white/50" />
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="hidden lg:col-span-4 lg:block">
            <Placeholder className="sticky top-32 aspect-[4/5] w-full" />
          </Reveal>

          <div className="lg:col-span-8">
            <Reveal>
              <H2>
                <Souligne texte={constat.titre} mot="inégal" />
              </H2>
              <ul className="mt-10 space-y-6">
                {constat.problemes.map((p, i) => (
                  <li key={i} className="flex gap-5 text-lg leading-relaxed text-ink/80">
                    <span aria-hidden="true" className="mt-[0.8em] h-px w-6 shrink-0 bg-navy/40" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delai={100}>
              <div className="relative mt-14 overflow-hidden rounded-md bg-navy-deep p-8 shadow-soft sm:p-12">
                <Blob className="-right-24 -top-24 h-64 w-64 bg-emerald/20" />
                <Eyebrow as="h3" clair>
                  {constat.reponseTitre}
                </Eyebrow>
                <ul className="relative mt-8 space-y-6">
                  {constat.solutions.map((s, i) => (
                    <li
                      key={i}
                      className="font-serif text-xl font-normal italic leading-snug text-white sm:text-2xl"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  )
}
