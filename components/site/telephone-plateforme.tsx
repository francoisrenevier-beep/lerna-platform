import { BarChart3, BookOpen, Home, LayoutGrid } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * Maquette d'un téléphone affichant l'espace apprenant LEARNA.
 * Dessinée en HTML/CSS (aucune image externe) ; purement illustrative :
 * l'ensemble est exposé comme une seule image aux technologies d'assistance.
 */
export function TelephonePlateforme({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Aperçu de l'espace apprenant LEARNA sur un téléphone"
      className={cn("relative", className)}
    >
      <div aria-hidden="true" className="select-none">
        {/* Boîtier */}
        <div className="relative aspect-[9/17] rounded-[2.6rem] bg-navy-deep p-[9px] shadow-[0_40px_80px_-30px_rgba(20,34,63,0.55)] ring-1 ring-white/10">
          {/* Boutons latéraux */}
          <span className="absolute -left-[3px] top-24 h-10 w-[3px] rounded-l bg-navy-deep" />
          <span className="absolute -left-[3px] top-36 h-14 w-[3px] rounded-l bg-navy-deep" />
          <span className="absolute -right-[3px] top-28 h-16 w-[3px] rounded-r bg-navy-deep" />

          {/* Écran */}
          <div className="relative flex h-full flex-col overflow-hidden rounded-[2.05rem] bg-cream">
            {/* Encoche */}
            <div className="absolute left-1/2 top-2 z-20 h-[22px] w-24 -translate-x-1/2 rounded-full bg-navy-deep" />

            {/* En-tête navy */}
            <div className="relative shrink-0 overflow-hidden bg-navy px-5 pb-5 pt-11 text-white">
              <div className="absolute -right-10 -top-12 h-36 w-36 rounded-full bg-emerald/30 blur-2xl" />
              <p className="relative text-[9px] font-semibold uppercase tracking-[0.2em] text-emerald">
                Mon espace
              </p>
              <p className="relative mt-1 font-serif text-[22px] leading-tight">Bonjour, Camille</p>
            </div>

            <div className="min-h-0 flex-1 space-y-3 overflow-hidden px-4 pb-4 pt-4">
              {/* Reprendre */}
              <div className="rounded-sm border border-navy/10 bg-white p-3.5 shadow-soft">
                <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-emerald-ink">
                  Reprendre où vous en étiez
                </p>
                <p className="mt-1.5 font-serif text-[15px] leading-snug text-navy">
                  Comprendre le sommeil
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="h-1.5 flex-1 rounded-full bg-sand">
                    <div className="h-1.5 w-[64%] rounded-full bg-emerald" />
                  </div>
                  <span className="text-[10px] font-medium text-ink/70">64 %</span>
                </div>
                <div className="mt-3 inline-block rounded-sm bg-emerald px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-navy">
                  Continuer →
                </div>
              </div>

              {/* Chiffres */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-sm border border-navy/10 bg-white p-3">
                  <p className="font-serif text-2xl leading-none text-navy">3</p>
                  <p className="mt-1 text-[10px] leading-tight text-ink/70">Formations en cours</p>
                </div>
                <div className="rounded-sm border border-navy/10 bg-white p-3">
                  <p className="font-serif text-2xl leading-none text-navy">2</p>
                  <p className="mt-1 text-[10px] leading-tight text-ink/70">Attestations</p>
                </div>
              </div>

              {/* Suggestions */}
              <p className="pt-1 text-[9px] font-semibold uppercase tracking-[0.15em] text-ink/70">
                Catalogue
              </p>
              {[
                ["Comprendre la violence", "bg-mist"],
                ["Comprendre le vieillissement", "bg-sand"],
              ].map(([titre, fond]) => (
                <div
                  key={titre}
                  className="flex items-center gap-3 rounded-sm border border-navy/10 bg-white p-2.5"
                >
                  <div className={cn("h-9 w-9 shrink-0 rounded-sm", fond)} />
                  <p className="font-serif text-[13px] leading-snug text-navy">{titre}</p>
                </div>
              ))}
            </div>

            {/* Barre de navigation mobile */}
            <div className="flex shrink-0 border-t border-navy/10 bg-cream px-1 pb-4 pt-2">
              {[
                ["Accueil", Home, true],
                ["Catalogue", LayoutGrid, false],
                ["Formations", BookOpen, false],
                ["Progression", BarChart3, false],
              ].map(([label, Icone, actif]) => {
                const I = Icone as typeof Home
                return (
                  <div
                    key={label as string}
                    className={cn(
                      "relative flex flex-1 flex-col items-center gap-0.5",
                      actif ? "text-emerald-ink" : "text-ink/60",
                    )}
                  >
                    {actif && <span className="absolute -top-2 h-0.5 w-6 bg-emerald" />}
                    <I className="h-4 w-4" strokeWidth={1.8} />
                    <span className="text-[8px] font-medium">{label as string}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
