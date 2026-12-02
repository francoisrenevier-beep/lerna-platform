import { moduleLibreDeFormation } from "@/content/decouverte"
import type { FormationPublique } from "@/lib/catalogue-public"
import {
  IconeNiveau,
  VignetteVitrine,
  getDomaineVitrineOuNeutre,
  getNiveauVitrine,
} from "@/components/vitrine/domaines"
import { CardLink } from "@/components/site/primitives"

/**
 * Patron 5 — carte catalogue éditoriale. Mêmes données, mêmes règles et même
 * ordre de lecture que `CarteFormationPublique` : vignette de domaine (et son
 * titre court), badges, titre, description, métadonnées, lien d'accès libre.
 * Toute métadonnée absente est omise.
 */

function formaterDuree(minutes: number): string {
  if (minutes < 60) return `${minutes} min`
  const heures = Math.floor(minutes / 60)
  const reste = minutes % 60
  return reste > 0 ? `${heures} h ${reste}` : `${heures} h`
}

const clamp = (lignes: number) =>
  ({
    display: "-webkit-box",
    WebkitLineClamp: lignes,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
  }) as const

export function CarteFormation({ formation }: { formation: FormationPublique }) {
  const domaine = getDomaineVitrineOuNeutre(formation.domaine)
  const niveau = getNiveauVitrine(formation.niveau)
  const libre = moduleLibreDeFormation(formation.slug)

  const metadonnees: string[] = []
  if (formation.nbModules !== null) {
    metadonnees.push(`${formation.nbModules} module${formation.nbModules > 1 ? "s" : ""}`)
  }
  if (formation.dureeMinutes !== null) {
    metadonnees.push(formaterDuree(formation.dureeMinutes))
  }
  if (niveau) {
    metadonnees.push(niveau.label)
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-md bg-sand transition-shadow duration-300 hover:shadow-soft">
      {/* Vignette de domaine, identique au catalogue connecté */}
      <div className="relative m-3 mb-0 flex-shrink-0 overflow-hidden rounded-sm" style={{ height: 168 }}>
        <VignetteVitrine titre={formation.titre} titreCourt={formation.titreCourt} domaine={domaine} />

        {libre && (
          <span className="absolute left-3 top-3 rounded-sm bg-emerald px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-navy">
            Accès libre
          </span>
        )}

        {domaine.label && (
          <span
            className="absolute bottom-3 right-3 rounded-sm px-2.5 py-1 text-xs font-semibold"
            style={{ backgroundColor: domaine.badgeBg, color: domaine.badgeText }}
          >
            {domaine.label}
          </span>
        )}

        {niveau && (
          <span
            className="absolute bottom-3 left-3 flex items-center gap-1 rounded-sm px-2 py-0.5 text-xs font-semibold"
            style={{ backgroundColor: "rgba(255,255,255,0.9)", color: niveau.couleur }}
          >
            <IconeNiveau />
            {niveau.label}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-6 pb-6 pt-6">
        <h3 className="font-serif text-xl font-normal leading-snug text-navy" style={clamp(2)}>
          {formation.titre}
        </h3>

        {formation.description && (
          <p className="mt-3 text-sm leading-relaxed text-ink/75" style={clamp(3)}>
            {formation.description}
          </p>
        )}

        {(metadonnees.length > 0 || libre) && (
          <div className="mt-auto pt-6">
            <div aria-hidden="true" className="h-px w-full bg-navy/15" />
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
              {metadonnees.length > 0 && (
                <ul className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink/70">
                  {metadonnees.map((valeur, i) => (
                    <li key={valeur} className="flex items-center gap-2">
                      {i > 0 && (
                        <span aria-hidden="true" className="text-ink/40">
                          ·
                        </span>
                      )}
                      {valeur}
                    </li>
                  ))}
                </ul>
              )}

              {libre && (
                <CardLink href={`/decouvrir/${libre.slug}`} className="flex-shrink-0">
                  Suivre un module →
                </CardLink>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
