import Link from "next/link"
import { Check } from "lucide-react"

/**
 * Le tarif de la page /tarifs tant que `TARIF_PUBLIC_AFFICHE` est à `false`.
 *
 * Remplace la formule, le simulateur et la grille — qui restent montés dans la
 * branche voisine de la page — par l'annonce d'une proposition établie
 * institution par institution.
 *
 * Aucun chiffre ici, et ne jamais en réintroduire tant que le barème est
 * masqué : un montant plancher ou un ordre de grandeur rendrait l'interrupteur
 * inopérant. Ce que la licence couvre reste en revanche énoncé en entier, pour
 * qu'une direction sache ce qu'elle demande avant d'écrire.
 */

const contenuProposition = [
  "Le montant de votre licence annuelle",
  "Les conditions qui s'y appliquent",
  "Le périmètre couvert, secteur par secteur",
]

/** @deprecated Ancien barème. Remplacé par `TarifsPageV2`, qui publie la grille 2 CHF par ETP. */
export function TarifSurProposition() {
  return (
    <div className="mt-10 rounded-2xl border border-[#1B2D5B]/10 bg-white p-7 sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-[#3DBFA0]">
        Sur proposition
      </p>
      <h3 className="mt-3 text-xl font-bold tracking-tight text-[#1B2D5B] sm:text-2xl">
        Une proposition établie pour votre institution
      </h3>

      <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
        La licence est annuelle et se calcule sur l&apos;effectif de votre
        institution. Nous l&apos;établissons institution par institution plutôt
        que de publier une grille&nbsp;: vous recevez le montant qui vous
        concerne, et non un barème à interpréter.
      </p>

      <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
        La formation signature et l&apos;accès au catalogue ne se souscrivent pas
        séparément. Le calcul se fait sur les ETP par simplicité&nbsp;: aucun
        collaborateur n&apos;est décompté.
      </p>

      <div className="mt-7 border-t border-[#1B2D5B]/10 pt-6">
        <p className="text-sm font-semibold text-[#1B2D5B]">
          Ce que vous recevez
        </p>
        <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-3">
          {contenuProposition.map((element) => (
            <li key={element} className="flex items-start gap-2.5">
              <Check
                aria-hidden
                className="mt-0.5 h-5 w-5 shrink-0 text-[#3DBFA0]"
              />
              <span className="text-sm leading-relaxed text-muted-foreground">
                {element}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <Link
        href="/contact?sujet=licence-institutionnelle"
        className="mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-[#1B2D5B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B2D5B]/90"
      >
        Demander une proposition →
      </Link>
    </div>
  )
}
