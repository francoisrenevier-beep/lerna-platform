import { getStatsPubliques } from "@/lib/stats-publiques"
import { Container } from "@/components/site/primitives"

/**
 * Bandeau de chiffres clés — version éditoriale de components/stats-accueil.
 * Même source (lib/stats-publiques), mêmes libellés, même règle : si la base
 * est injoignable, seuls les libellés s'affichent, jamais un chiffre inventé.
 */
export async function StatsBandeau() {
  const stats = await getStatsPubliques()

  const entrees = [
    {
      chiffre: stats ? String(stats.professionnelsFormes) : null,
      libelle: "professionnels ont déjà suivi une formation sur Learna",
    },
    {
      chiffre: stats ? String(stats.formationsPubliees) : null,
      libelle: "formations disponibles sur la plateforme",
    },
  ]

  return (
    <section className="bg-cream pb-16 text-ink sm:pb-20">
      <Container>
        <div className="grid gap-10 border-t border-navy/15 pt-12 sm:grid-cols-2 sm:gap-16">
          {entrees.map((entree) => (
            <div key={entree.libelle} className="flex items-baseline gap-6">
              {entree.chiffre && (
                <p className="font-serif text-6xl font-normal leading-none text-navy tabular-nums sm:text-7xl">
                  {entree.chiffre}
                </p>
              )}
              <p className="max-w-[16rem] text-base leading-relaxed text-ink/75">{entree.libelle}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
