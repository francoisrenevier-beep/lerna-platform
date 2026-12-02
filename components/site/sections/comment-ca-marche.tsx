import { steps } from "@/components/how-it-works"
import { Badge, Blob, Container, H2, H3, Section, Souligne } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"

// Mot mis en italique accent dans chaque titre de carte (texte inchangé).
const accents = ["licence annuelle", "code institutionnel", "à son rythme"]

/** Patron 3 — trois points (fond navy). Version éditoriale de HowItWorks. */
export function CommentCaMarche() {
  return (
    <Section fond="navy">
      <Blob className="-right-40 -top-40 h-[30rem] w-[30rem] bg-emerald/15" />
      <Blob className="-bottom-56 -left-40 h-[30rem] w-[30rem] bg-white/5" />
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <H2 className="text-white">
            <Souligne texte={"Comment ça fonctionne\u00a0?"} mot="fonctionne" />
          </H2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/75">
            Un processus simple pour former toute votre équipe
          </p>
        </Reveal>

        <div className="mt-20 grid gap-12 lg:grid-cols-3 lg:gap-8">
          {steps.map((step, index) => (
            <Reveal key={index} delai={index * 120}>
              <div className="relative h-full rounded-md bg-cream px-8 pb-10 pt-12 text-ink shadow-soft">
                <Badge className="absolute -top-4 left-8 font-serif text-base tracking-normal">
                  {step.number}
                </Badge>
                <H3 className="text-balance">
                  <Souligne texte={step.title} mot={accents[index]} variante="accent" />
                </H3>
                <p className="mt-4 leading-relaxed text-ink/75">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}
