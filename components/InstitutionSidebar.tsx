"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"
import { LayoutDashboard, Users, BarChart3, UserCircle, LogOut } from "lucide-react"

type InstitutionSidebarProps = {
  pageActive: "dashboard" | "collaborateurs" | "statistiques" | "profil"
  institution?: string
}

function IconChevronLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6"/>
    </svg>
  )
}

function IconChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6"/>
    </svg>
  )
}

const STORAGE_KEY = "lerna_sidebar_collapsed"

export function InstitutionSidebar({ pageActive, institution }: InstitutionSidebarProps) {
  const router = useRouter()
  const [collapsed, setCollapsed] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === "true") setCollapsed(true)
    setMounted(true)
  }, [])

  const toggleCollapsed = () => {
    const next = !collapsed
    setCollapsed(next)
    localStorage.setItem(STORAGE_KEY, String(next))
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/")
  }

  const liens = [
    { href: "/institution/dashboard",      label: "Tableau de bord",    id: "dashboard",      Icon: LayoutDashboard },
    { href: "/institution/collaborateurs", label: "Mes collaborateurs", id: "collaborateurs", Icon: Users           },
    { href: "/institution/statistiques",   label: "Statistiques",       id: "statistiques",   Icon: BarChart3       },
    { href: "/profil",                     label: "Mon profil",          id: "profil",         Icon: UserCircle      },
  ]

  const sidebarWidth = !mounted ? 256 : collapsed ? 64 : 256

  return (
    <div
      className="hidden md:block flex-shrink-0"
      style={{ width: sidebarWidth, transition: "width 0.25s ease" }}
    >
    <aside
      className="fixed top-0 left-0 flex flex-col overflow-y-auto overflow-x-hidden bg-navy text-white"
      style={{
        width: sidebarWidth,
        height: "100vh",
        transition: "width 0.25s ease",
        zIndex: 40,
      }}
    >
      {/* Logo */}
      <div className="flex-shrink-0 overflow-hidden border-b border-white/10">
        {collapsed ? (
          <div className="flex items-center justify-center py-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-emerald font-serif text-base text-navy">
              L
            </div>
          </div>
        ) : (
          <img src="/logo-learna-bleu.png" alt="LEARNA" className="block w-full h-auto mix-blend-lighten" />
        )}
      </div>

      {/* Sélecteur de vue */}
      {!collapsed && (
        <div className="px-3 pt-4 pb-1 flex-shrink-0">
          <div className="flex gap-0.5 rounded-sm border border-white/15 p-0.5">
            <span className="flex-1 select-none rounded-sm bg-emerald px-2 py-1.5 text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-navy">
              Vue RH
            </span>
            <a
              href="/dashboard"
              className="flex-1 rounded-sm px-2 py-1.5 text-center text-[11px] font-medium uppercase tracking-[0.12em] text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              Mon espace
            </a>
          </div>
        </div>
      )}

      <nav className="flex-1 px-2 py-4 space-y-0.5">
        {liens.map(function(lien) {
          const estActif = lien.id === pageActive
          return (
            <a
              key={lien.id}
              href={lien.href}
              title={collapsed ? lien.label : undefined}
              aria-current={estActif ? "page" : undefined}
              className={
                "flex items-center gap-2.5 rounded-sm border-l-[3px] text-sm font-medium transition-colors " +
                (estActif
                  ? "border-emerald bg-white/10 text-white"
                  : "border-transparent text-white/75 hover:bg-white/[0.08] hover:text-white")
              }
              style={{
                padding: collapsed ? "0.625rem 0" : "0.625rem calc(0.75rem - 3px)",
                justifyContent: collapsed ? "center" : undefined,
              }}
            >
              <lien.Icon className={"w-[18px] h-[18px] flex-shrink-0" + (estActif ? " text-emerald" : "")} strokeWidth={1.8} />
              {!collapsed && lien.label}
            </a>
          )
        })}
      </nav>

      <div className="px-2 pb-3 border-t border-white/10 pt-3 space-y-1 flex-shrink-0">
        {institution && !collapsed && (
          <div className="rounded-sm border border-white/10 bg-white/5 px-3 py-2.5">
            <p className="mb-0.5 text-[10px] uppercase tracking-[0.15em] text-white/65">Institution</p>
            <p className="truncate font-serif text-sm text-white">{institution}</p>
          </div>
        )}
        <button
          onClick={handleLogout}
          title={collapsed ? "Se déconnecter" : undefined}
          className="w-full flex items-center gap-2.5 rounded-sm hover:bg-white/[0.08] text-white/70 hover:text-white text-sm transition-colors"
          style={{
            padding: collapsed ? "0.625rem 0" : "0.625rem 0.75rem",
            justifyContent: collapsed ? "center" : undefined,
          }}
        >
          <LogOut className="w-[18px] h-[18px] flex-shrink-0" strokeWidth={1.8} />
          {!collapsed && "Se déconnecter"}
        </button>

        {/* Bouton masquer/afficher */}
        <button
          onClick={toggleCollapsed}
          title={collapsed ? "Afficher le menu" : "Masquer le menu"}
          className="w-full flex items-center gap-2 rounded-sm text-xs transition-colors duration-100 text-white/65 hover:bg-white/[0.06] hover:text-white"
          style={{
            padding: collapsed ? "0.5rem 0" : "0.5rem 0.75rem",
            justifyContent: collapsed ? "center" : undefined,
          }}
        >
          {collapsed ? <IconChevronRight /> : <IconChevronLeft />}
          {!collapsed && <span>Masquer</span>}
        </button>
      </div>
    </aside>
    </div>
  )
}
