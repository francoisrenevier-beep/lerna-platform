"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { cn } from "@/lib/utils"

/**
 * Apparition au scroll (fondu + translation de 16 px). Le contenu est rendu
 * côté serveur et reste dans le DOM : seule l'opacité change. Désactivé par
 * `prefers-reduced-motion` (voir .site-reveal dans globals.css).
 */
export function Reveal({
  children,
  className,
  delai = 0,
}: {
  children: ReactNode
  className?: string
  /** Décalage en millisecondes, pour échelonner des cartes. */
  delai?: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!("IntersectionObserver" in window)) {
      el.dataset.visible = "true"
      return
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.visible = "true"
          obs.disconnect()
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn("site-reveal", className)}
      style={delai ? { transitionDelay: `${delai}ms` } : undefined}
    >
      {children}
    </div>
  )
}
