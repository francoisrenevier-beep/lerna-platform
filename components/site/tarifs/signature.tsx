import { Clock } from "lucide-react"

import { formationSignature } from "@/content/site"
import { SIGNATURE_MIN_ETP } from "@/lib/pricing/tarifs"
import { etapes, sujets } from "@/components/tarifs-formation-signature-v2"
import { Badge, Blob, Container, H2, H3, Placeholder, Section, Souligne } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"

/**
 * Patron 4 — offre phare : version éditoriale de `TarifsFormationSignatureV2`.
 * Mêmes textes, même règle : aucun montant n'est affiché au sujet de la
 * formation signature, seule l'enveloppe de travail reste visible.
 */
export function SignatureTarifs() {
  return (
    <Section fond="mist">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-md bg-navy text-white shadow-soft">
            <Blob className="-right-32 -top-32 h-96 w-96 bg-emerald/20" />
            <Blob className="-bottom-40 -left-32 h-96 w-96 bg-emerald/10" />

            <div className="relative grid lg:grid-cols-12">
              <div className="p-6 sm:p-8 lg:col-span-4 lg:p-10 lg:pr-0">
                <Placeholder className="aspect-[4/3] h-full w-full shadow-none lg:aspect-auto lg:min-h-[22rem]" />
              </div>
              <div className="flex flex-col justify-center px-6 pb-10 sm:px-10 lg:col-span-8 lg:px-14 lg:py-14">
                <div>
                  <Badge ton="gold">Incluse dès {SIGNATURE_MIN_ETP} ETP</Badge>
                </div>
                <H2 className="mt-6 text-white">
                  <Souligne texte="Votre formation signature" mot="signature" />
                </H2>
                <p className="mt-6 text-lg leading-relaxed text-white/80">
                  Le catalogue traite ce qui est commun au secteur. Votre formation
                  signature comble l&apos;écart qui reste. {formationSignature.definition}{" "}
                  Une formation qui parle de votre maison est suivie autrement
                  qu&apos;une formation qui parle du secteur en général.
                </p>
              </div>
            </div>

            <div className="relative border-t border-white/15 px-6 py-12 sm:px-10 lg:px-14">
              {/* Les quatre étapes, en frise. Le trait n'apparaît qu'à partir de lg. */}
              <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                <div
                  aria-hidden
                  className="pointer-events-none absolute left-0 right-0 top-[1.1rem] hidden h-px bg-white/15 lg:block"
                />
                {etapes.map((etape) => (
                  <li key={etape.numero} className="relative">
                    <Badge className="relative font-serif text-base tracking-normal ring-8 ring-navy">
                      {etape.numero}
                    </Badge>
                    <H3 className="mt-5 text-xl text-white sm:text-xl">{etape.titre}</H3>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">{etape.description}</p>
                  </li>
                ))}
              </ol>

              {/* L'enveloppe est annoncée, pas sous-entendue. */}
              <div className="mt-12 flex items-start gap-4 rounded-sm bg-navy-deep p-6">
                <Clock aria-hidden className="mt-1 h-5 w-5 shrink-0 text-emerald" />
                <p className="font-serif text-lg italic leading-relaxed text-white">
                  Une adaptation par année de licence, ouverte{" "}
                  {formationSignature.disponibilite}, pour une enveloppe de{" "}
                  {formationSignature.enveloppe} de travail. Les premiers mois servent
                  à repérer les modules qui comptent pour vos équipes.{" "}
                  {formationSignature.inclusionComplete}
                </p>
              </div>

              <div className="mt-12 grid gap-8 border-t border-white/15 pt-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h3 className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
                    <span aria-hidden="true" className="inline-block h-px w-6 bg-current" />
                    Des sujets possibles
                  </h3>
                  <ul className="mt-5 flex flex-wrap gap-2.5">
                    {sujets.map((sujet) => (
                      <li
                        key={sujet}
                        className="rounded-sm border border-white/20 bg-white/[0.06] px-4 py-2 text-sm text-white/90"
                      >
                        {sujet}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="leading-relaxed text-white/75 lg:col-span-5">
                  Elle reste dans le champ social, relationnel et éthique : ni contenu
                  clinique, ni avis juridique. Elle ne remplace pas le présentiel, elle
                  le prépare et ancre ce qui a été transmis.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
