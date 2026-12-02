import Link from "next/link"
import { useId, type ComponentProps, type ReactNode } from "react"
import { cn } from "@/lib/utils"

// ─────────────────────────────────────────────────────────────────────────────
// Primitives de présentation du site vitrine (refonte éditoriale).
//
// Règle d'or : ces composants ne produisent aucun texte visible. Tout libellé
// vient de l'appelant, donc du contenu existant (content/site.ts ou pages).
// Les éléments purement décoratifs (blobs, soulignés, traits) sont aria-hidden.
// ─────────────────────────────────────────────────────────────────────────────

export type Fond = "cream" | "sand" | "mist" | "navy" | "white"

const FONDS: Record<Fond, string> = {
  cream: "bg-cream text-ink",
  sand: "bg-sand text-ink",
  mist: "bg-mist text-ink",
  navy: "bg-navy text-white",
  white: "bg-white text-ink",
}

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("relative mx-auto max-w-6xl px-5 sm:px-8", className)} {...props} />
}

export function Section({
  fond = "cream",
  className,
  children,
  ...props
}: ComponentProps<"section"> & { fond?: Fond }) {
  return (
    <section
      className={cn("relative overflow-hidden py-20 sm:py-24 lg:py-32", FONDS[fond], className)}
      {...props}
    >
      {children}
    </section>
  )
}

// ─── Décor ───────────────────────────────────────────────────────────────────

/** Forme organique floue, débordant des bords. Purement décorative. */
export function Blob({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute rounded-[42%_58%_63%_37%/45%_40%_60%_55%] blur-3xl",
        className,
      )}
    />
  )
}

/** Petit trait horizontal de 24 px qui précède (ou encadre) un surtitre. */
function Trait({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("inline-block h-px w-6 bg-current", className)} />
}

/**
 * Surtitre : Inter, capitales espacées. `centre` ajoute un trait de chaque côté.
 * Sur fond sombre, passer `clair`.
 */
export function Eyebrow({
  children,
  centre = false,
  clair = false,
  as: Balise = "p",
  className,
}: {
  children: ReactNode
  centre?: boolean
  clair?: boolean
  /** Garde la sémantique d'un intertitre existant (h2, h3) sous l'aspect surtitre. */
  as?: "p" | "h2" | "h3" | "span"
  className?: string
}) {
  return (
    <Balise
      className={cn(
        "flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em]",
        clair ? "text-emerald" : "text-emerald-ink",
        centre && "justify-center",
        className,
      )}
    >
      <Trait />
      <span>{children}</span>
      {centre && <Trait />}
    </Balise>
  )
}

/** Souligné manuscrit en SVG, posé sous le ou les mots enveloppés. */
export function Underline({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline whitespace-nowrap">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-[0.12em] left-[-2%] h-[0.32em] w-[104%] text-emerald"
      >
        <path
          d="M2 8.5C38 3.5 92 2 198 6.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  )
}

/** Mot mis en italique serif, couleur accent (titres de cartes). */
export function Accent({ children, clair = false }: { children: ReactNode; clair?: boolean }) {
  return (
    <em className={cn("font-serif italic", clair ? "text-emerald" : "text-emerald-ink")}>
      {children}
    </em>
  )
}

/**
 * Met en valeur la première occurrence de `mot` dans `texte`, sans altérer
 * le texte : le contenu reste une chaîne de content/site.ts, découpée à
 * l'affichage. Si `mot` est absent, le texte est rendu tel quel.
 */
export function Souligne({
  texte,
  mot,
  variante = "underline",
  clair = false,
}: {
  texte: string
  mot: string
  variante?: "underline" | "accent"
  clair?: boolean
}) {
  const i = texte.indexOf(mot)
  if (i === -1) return <>{texte}</>
  const cible = texte.slice(i, i + mot.length)
  return (
    <>
      {texte.slice(0, i)}
      {variante === "underline" ? (
        <Underline>{cible}</Underline>
      ) : (
        <Accent clair={clair}>{cible}</Accent>
      )}
      {texte.slice(i + mot.length)}
    </>
  )
}

// ─── Titres ──────────────────────────────────────────────────────────────────

export function H1({ className, ...props }: ComponentProps<"h1">) {
  return (
    <h1
      className={cn(
        "font-serif text-[2.5rem] font-normal leading-[1.05] tracking-[-0.01em] text-navy sm:text-6xl lg:text-7xl",
        className,
      )}
      {...props}
    />
  )
}

export function H2({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "font-serif text-[2rem] font-normal leading-[1.1] tracking-[-0.01em] text-navy sm:text-[2.75rem]",
        className,
      )}
      {...props}
    />
  )
}

export function H3({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      className={cn("font-serif text-xl font-normal leading-snug text-navy sm:text-2xl", className)}
      {...props}
    />
  )
}

// ─── Actions ─────────────────────────────────────────────────────────────────

type Variante = "emerald" | "navy" | "outline" | "outline-clair" | "white"

const VARIANTES: Record<Variante, string> = {
  // Texte navy sur emerald : le blanc ne passe pas AA (2.3:1).
  emerald: "bg-emerald text-navy hover:bg-emerald-dark hover:text-white",
  navy: "bg-navy text-white hover:bg-navy-deep",
  outline: "border border-navy text-navy hover:bg-navy hover:text-white",
  "outline-clair": "border border-white/60 text-white hover:bg-white hover:text-navy",
  white: "bg-white text-navy hover:bg-cream",
}

/** Bouton rectangulaire, capitales espacées. Toujours un lien. */
export function ButtonLink({
  variante = "emerald",
  className,
  ...props
}: ComponentProps<typeof Link> & { variante?: Variante }) {
  return (
    <Link
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-sm px-6 py-4 text-center sm:whitespace-nowrap text-xs font-semibold uppercase tracking-[0.15em] transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald",
        VARIANTES[variante],
        className,
      )}
      {...props}
    />
  )
}

/**
 * Lien de carte en capitales espacées. Si le libellé se termine par « → »,
 * la flèche glisse au survol (elle reste dans le texte, rien n'est ajouté).
 */
export function CardLink({
  children,
  clair = false,
  className,
  ...props
}: Omit<ComponentProps<typeof Link>, "children"> & { children: string; clair?: boolean }) {
  const fleche = children.endsWith("→")
  const libelle = fleche ? children.slice(0, -1).trimEnd() : children
  return (
    <Link
      className={cn(
        "group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald",
        clair ? "text-emerald hover:text-white" : "text-emerald-ink hover:text-navy",
        className,
      )}
      {...props}
    >
      {libelle}
      {fleche && (
        <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      )}
    </Link>
  )
}

/** Étiquette rectangulaire : statut ou chiffre clé. */
export function Badge({
  children,
  ton = "emerald",
  className,
}: {
  children: ReactNode
  ton?: "emerald" | "gold" | "navy"
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.15em]",
        ton === "emerald" && "bg-emerald text-navy",
        ton === "gold" && "bg-gold text-navy",
        ton === "navy" && "bg-navy text-white",
        className,
      )}
    >
      {children}
    </span>
  )
}

// ─── Visuels ─────────────────────────────────────────────────────────────────

/**
 * Emplacement de visuel en attente d'une image réelle : fond sand et motif
 * discret. Aucune image externe ni banque d'images.
 */
export function Placeholder({ className }: { className?: string }) {
  const motif = `motif-${useId().replace(/:/g, "")}`
  return (
    <div
      aria-hidden="true"
      className={cn("relative overflow-hidden rounded-md bg-sand shadow-soft", className)}
    >
      {/* TODO visuel */}
      <svg className="absolute inset-0 h-full w-full text-navy/[0.07]">
        <defs>
          <pattern id={motif} width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.4" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${motif})`} />
      </svg>
      <div className="absolute -bottom-1/4 -right-1/4 h-3/4 w-3/4 rounded-full bg-emerald/20 blur-2xl" />
      <div className="absolute -left-1/4 top-1/4 h-1/2 w-1/2 rounded-full bg-navy/10 blur-2xl" />
    </div>
  )
}
