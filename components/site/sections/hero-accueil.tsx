import { hero } from "@/content/site"
import { Blob, ButtonLink, Container, H1, Section, Souligne } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"
import { TelephonePlateforme } from "@/components/site/telephone-plateforme"

/** Patron 1 — hero éditorial (fond cream). Contenu : `hero` de content/site.ts. */
export function HeroAccueil() {
  return (
    <Section fond="cream" className="pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-28 lg:pt-20">
      <Blob className="-right-40 -top-40 h-[34rem] w-[34rem] bg-emerald/25" />
      <Blob className="-bottom-48 -left-40 h-[28rem] w-[28rem] bg-mist/70" />

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <H1 className="text-balance">
              <Souligne texte={hero.titre} mot="regards" />
            </H1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/80">{hero.soutitre}</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/formations-ressources" variante="navy">
                Découvrir les formations
              </ButtonLink>
              <ButtonLink href="/contact" variante="outline">
                Demander une licence institution
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delai={150}>
            <div className="relative mx-auto max-w-md lg:ml-auto lg:mr-0">
              <div className="relative">
                <div aria-hidden="true" className="aspect-[3/4] w-full">
                  <div className="absolute left-1/2 top-[38%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald/20 blur-3xl" />
                </div>
                <TelephonePlateforme className="absolute left-1/2 top-[5%] w-[14.5rem] -translate-x-1/2 -rotate-[4deg] sm:w-[16rem]" />
              </div>

              {/* Mentions non périssables — aucune valeur chiffrée liée au catalogue. */}
              <ul className="relative -mt-16 ml-6 mr-6 divide-y divide-navy/10 rounded-md bg-white px-6 py-2 shadow-soft sm:-ml-10 sm:mr-12 lg:-ml-8 lg:mr-8">
                {hero.mentions.map((m) => (
                  <li key={m.mention} className="flex items-baseline gap-4 py-3.5">
                    <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full bg-emerald" />
                    <span>
                      <span className="block font-serif text-lg leading-tight text-navy">{m.mention}</span>
                      <span className="mt-0.5 block text-sm text-ink/70">{m.precision}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
