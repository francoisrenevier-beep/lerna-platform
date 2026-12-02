import { formationInstitution } from "@/content/site"
import { Blob, ButtonLink, Container, H2, H3, Placeholder, Section, Souligne } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"

/**
 * Patron 4 — offre phare (fond cream, carte navy). Version éditoriale de
 * FormationInstitution : la formation signature, valeur principale de l'offre.
 */
export function FormationSignaturePhare() {
  return (
    <Section fond="cream">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-md bg-navy text-white shadow-soft">
            <Blob className="-right-32 -top-32 h-96 w-96 bg-emerald/20" />

            <div className="relative grid lg:grid-cols-12">
              <div className="p-6 sm:p-8 lg:col-span-5 lg:p-10 lg:pr-0">
                <Placeholder className="aspect-[4/3] h-full w-full shadow-none lg:aspect-auto lg:min-h-[26rem]" />
              </div>

              <div className="flex flex-col justify-center px-6 pb-10 sm:px-10 lg:col-span-7 lg:px-14 lg:py-14">
                <H2 className="text-white">
                  <Souligne texte={formationInstitution.titre} mot="signature" />
                </H2>
                <p className="mt-6 text-lg leading-relaxed text-white/80">
                  {formationInstitution.introduction}
                </p>
                <div className="mt-10">
                  <ButtonLink href={formationInstitution.cta.href} variante="white">
                    {formationInstitution.cta.libelle}
                  </ButtonLink>
                </div>
              </div>
            </div>

            <div className="relative grid gap-10 border-t border-white/15 px-6 py-12 sm:px-10 md:grid-cols-3 lg:px-14">
              {formationInstitution.colonnes.map((colonne, index) => (
                <div key={index}>
                  <H3 className="text-white">{colonne.titre}</H3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">{colonne.texte}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
