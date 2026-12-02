"use client"

import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"
import { cn } from "@/lib/utils"

/** Bouton discret « retour en haut », carré, en bas à droite. */
export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 800)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <button
      type="button"
      aria-label="Retour en haut de la page"
      onClick={() => {
        const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        window.scrollTo({ top: 0, behavior: reduit ? "auto" : "smooth" })
      }}
      className={cn(
        "fixed bottom-24 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-sm bg-navy text-white shadow-soft transition-opacity duration-300",
        "hover:bg-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald",
        visible ? "opacity-100" : "pointer-events-none opacity-0",
      )}
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUp aria-hidden="true" className="h-4 w-4" />
    </button>
  )
}
