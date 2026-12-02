import { etapes } from "@/components/comment-concu"
import { Badge, Blob, Container, H2, H3, Section, Souligne } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"

const accents = ["besoins du terrain", "expert·e du domaine", "toute l'équipe"]

/** Comment nos formations sont conçues — version éditoriale de CommentConcu (fond mist). */
export function Conception() {
  return (
    <Section fond="mist">
      <Blob className="-right-48 top-10 h-[30rem] w-[30rem] bg-white/50" />
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <H2>
            <Souligne texte="Comment nos formations sont conçues" mot="conçues" />
          </H2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink/80">
            Une démarche ancrée dans la pratique, du besoin réel à la formation
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-base text-ink/70">
            Nos formations ne sortent pas de la tête d'une seule personne. Elles partent du terrain
            et se construisent avec celles et ceux qui l'exercent.
          </p>
        </Reveal>

        <div className="mt-20 grid gap-12 lg:grid-cols-3 lg:gap-8">
          {etapes.map((etape, index) => (
            <Reveal key={index} delai={index * 120}>
              <div className="relative h-full rounded-md bg-cream px-8 pb-10 pt-12 shadow-soft">
                <Badge className="absolute -top-4 left-8 font-serif text-base tracking-normal">
                  {etape.number}
                </Badge>
                <H3 className="text-balance">
                  <Souligne texte={etape.title} mot={accents[index]} variante="accent" />
                </H3>
                <p className="mt-4 leading-relaxed text-ink/75">{etape.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mx-auto mt-16 max-w-2xl text-balance text-center font-serif text-2xl italic leading-snug text-navy">
            C'est notre façon d'ancrer les compétences sur le terrain : en partant de lui, et en y
            revenant.
          </p>
        </Reveal>
      </Container>
    </Section>
  )
}
