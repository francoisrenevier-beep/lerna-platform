import { temoignages } from "@/content/site"
import { Container, H2, Section, Souligne } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"
import { cn } from "@/lib/utils"

// Même règle que components/testimonials : un emplacement sans citation
// (témoignage de direction réservé) n'est pas rendu.
const actifs = temoignages.filter((t) => t.quote.trim() !== "")

/**
 * Patron 6 — témoignages (fond mist). Pas d'étoiles : aucune note n'existe
 * dans le contenu, on n'en invente pas.
 */
export function Temoignages() {
  if (actifs.length === 0) return null

  // Trois cartes : la centrale en couleur pleine. Quatre : deux rangées de deux.
  const grille = actifs.length % 4 === 0 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
  const pleine = actifs.length === 3 ? 1 : -1

  return (
    <Section fond="mist">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <H2>
            <Souligne texte={"Ce qu'en disent les collaborateurs"} mot="collaborateurs" />
          </H2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink/75">
            Des professionnels du travail social qui ont suivi une formation LEARNA
          </p>
        </Reveal>

        <div className={cn("mt-16 grid gap-6 lg:items-center", grille)}>
          {actifs.map((t, index) => {
            const fonce = index === pleine
            return (
              <Reveal key={index} delai={index * 120} className="h-full">
                <figure
                  className={cn(
                    "flex h-full flex-col rounded-md p-8 shadow-soft sm:p-10",
                    fonce ? "bg-navy text-white lg:py-14" : "bg-cream text-ink",
                  )}
                >
                  <span aria-hidden="true" className={cn("block h-px w-10", fonce ? "bg-emerald" : "bg-emerald-dark")} />
                  <blockquote
                    className={cn(
                      "mt-6 flex-1 font-serif text-lg italic leading-relaxed",
                      fonce ? "text-white" : "text-navy",
                    )}
                  >
                    <p>&ldquo;{t.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption
                    className={cn("mt-8 border-t pt-6", fonce ? "border-white/15" : "border-navy/10")}
                  >
                    <div className={cn("font-semibold", fonce ? "text-white" : "text-navy")}>
                      {t.author}
                    </div>
                    <div className={cn("text-sm", fonce ? "text-white/70" : "text-ink/70")}>
                      {t.typeInstitution ? `${t.role}, ${t.typeInstitution}` : t.role}
                    </div>
                    {t.institution && (
                      <div
                        className={cn(
                          "mt-1 text-sm font-medium",
                          fonce ? "text-emerald" : "text-emerald-ink",
                        )}
                      >
                        {t.institution}
                      </div>
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
