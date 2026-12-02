"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LogIn, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

// Mêmes liens et libellés que components/navigation.tsx.
const navLinks = [
  { label: "Accueil", href: "/" },
  { label: "Formations & Ressources", href: "/formations-ressources" },
  { label: "La solution", href: "/la-solution" },
  { label: "FAQ", href: "/faq" },
  { label: "Tarifs", href: "/tarifs" },
]

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald"

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolle, setScrolle] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolle(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Le menu plein écran bloque le défilement de la page sous-jacente.
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileMenuOpen])

  return (
    <nav
      className={cn(
        "sticky top-0 z-50 bg-cream/85 backdrop-blur-md transition-shadow duration-300",
        scrolle && "shadow-[0_10px_30px_-18px_rgba(27,45,91,0.35)]",
      )}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex h-20 items-center justify-between gap-6 lg:h-24">
          {/* Logo → Accueil. Le PNG a un fond blanc : multiply le fond dans le cream. */}
          <Link href="/" className={cn("flex-shrink-0 rounded-sm", focus)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-learna-blanc.png"
              alt="LEARNA"
              className="h-16 w-auto mix-blend-multiply lg:h-20"
            />
          </Link>

          <div className="hidden lg:flex lg:items-center lg:gap-7">
            {navLinks.map((link) => {
              const actif = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={actif ? "page" : undefined}
                  className={cn(
                    "relative whitespace-nowrap rounded-sm py-1 text-sm transition-colors",
                    actif ? "text-navy" : "text-ink/75 hover:text-navy",
                    focus,
                  )}
                >
                  {link.label}
                  {actif && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 left-0 h-px w-full bg-emerald"
                    />
                  )}
                </Link>
              )
            })}
          </div>

          {/* Connexion (clients) puis CTA commercial — même ordre qu'avant. */}
          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <Link
              href="/connexion"
              className={cn(
                "inline-flex items-center gap-2 whitespace-nowrap rounded-sm border border-navy px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-navy transition-colors hover:bg-navy hover:text-white",
                focus,
              )}
            >
              <LogIn aria-hidden="true" className="h-4 w-4" />
              Se connecter
            </Link>
            <Link
              href="/contact"
              className={cn(
                "inline-flex items-center whitespace-nowrap rounded-sm bg-emerald px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-navy transition-colors hover:bg-emerald-dark hover:text-white",
                focus,
              )}
            >
              Demander un accès
            </Link>
          </div>

          <button
            type="button"
            className={cn("relative z-50 rounded-sm p-2 text-navy lg:hidden", focus)}
            aria-expanded={mobileMenuOpen}
            aria-controls="menu-mobile"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Ouvrir le menu</span>
            {mobileMenuOpen ? (
              <X aria-hidden="true" className="h-6 w-6" />
            ) : (
              <Menu aria-hidden="true" className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Menu mobile plein écran */}
      {mobileMenuOpen && (
        <div
          id="menu-mobile"
          className="fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto bg-cream lg:hidden"
        >
          <div className="flex min-h-full flex-col px-5 pb-10 pt-6 sm:px-8">
            <div className="flex flex-col">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={cn(
                    "border-b border-navy/10 py-4 font-serif text-2xl text-navy",
                    focus,
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="mt-auto flex flex-col gap-3 pt-10">
              <Link
                href="/connexion"
                className={cn(
                  "flex w-full items-center justify-center gap-2 rounded-sm border border-navy px-4 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-navy",
                  focus,
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                <LogIn aria-hidden="true" className="h-4 w-4" />
                Se connecter
              </Link>
              <Link
                href="/contact"
                className={cn(
                  "flex w-full items-center justify-center rounded-sm bg-emerald px-4 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-navy",
                  focus,
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                Demander un accès
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
