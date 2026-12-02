"use client"

export const dynamic = "force-dynamic"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/Sidebar"
import { BottomNav } from "@/components/BottomNav"
import { PageHeader } from "@/components/PageHeader"
import { numeroAttestation, dureeHeuresFromMinutes, downloadAttestation } from "@/lib/attestation"

type AttestationRow = {
  id: string
  created_at: string
  profil_id: string
  formation_id: string
}

type Formation = {
  id: string
  titre: string
  duree_estimee_minutes: number
  slug: string
  categorie: string | null
}

type Profil = {
  prenom: string
  nom: string
}

function formatDate(dateStr: string) {
  if (!dateStr) return "—"
  return new Date(dateStr).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

export default function AttestationsPage() {
  const [attestations, setAttestations] = useState<AttestationRow[]>([])
  const [formations, setFormations] = useState<Record<string, Formation>>({})
  const [profil, setProfil] = useState<Profil | null>(null)
  const [loading, setLoading] = useState(true)
  const [queryError, setQueryError] = useState<string | null>(null)
  const [institution, setInstitution] = useState<string | undefined>(undefined)
  const [downloadingId, setDownloadingId] = useState<string | null>(null)
  const [downloadError, setDownloadError] = useState<string | null>(null)
  const [userEmail, setUserEmail] = useState<string>("")
  const router = useRouter()

  useEffect(() => {
    const getData = async () => {
      const result = await supabase.auth.getUser()
      const user = result.data.user
      if (!user) {
        router.push("/connexion")
        return
      }
      setUserEmail(user.email ?? "")

      const { data: profilData } = await supabase
        .from("profils")
        .select("prenom, nom")
        .eq("id", user.id)
        .single()
      if (profilData) setProfil(profilData)

      const { data: institutionData } = await supabase
        .from("institution_profils")
        .select("institutions(nom)")
        .eq("profil_id", user.id)
        .eq("statut", "actif")
        .maybeSingle()
      if (institutionData?.institutions) {
        const inst = institutionData.institutions as unknown as { nom: string }
        setInstitution(inst.nom)
      }

      let attData: AttestationRow[] | null = null
      const { data: withDate, error: errWithDate } = await supabase
        .from("attestations")
        .select("id, created_at, profil_id, formation_id")
        .eq("profil_id", user.id)
        .order("id", { ascending: false })

      if (errWithDate?.message?.includes("created_at")) {
        const { data: withoutDate, error: errWithout } = await supabase
          .from("attestations")
          .select("id, profil_id, formation_id")
          .eq("profil_id", user.id)
          .order("id", { ascending: false })
        if (errWithout) {
          setQueryError(errWithout.message)
          setLoading(false)
          return
        }
        attData = (withoutDate ?? []).map((a) => ({ ...a, created_at: "" }))
      } else if (errWithDate) {
        setQueryError(errWithDate.message)
        setLoading(false)
        return
      } else {
        attData = withDate ?? []
      }

      if (!attData || attData.length === 0) {
        setLoading(false)
        return
      }

      setAttestations(attData)

      const formationIds = [...new Set(attData.map((a) => a.formation_id))]
      const { data: formData, error: formError } = await supabase
        .from("formations")
        .select("id, titre, duree_estimee_minutes, slug, categorie")
        .in("id", formationIds)

      if (formError) {
        console.error("Erreur formations:", formError)
      } else if (formData) {
        const map: Record<string, Formation> = {}
        formData.forEach((f) => { map[f.id] = f })
        setFormations(map)
      }

      setLoading(false)
    }
    getData()
  }, [router])

  const handleDownload = async (att: AttestationRow) => {
    setDownloadingId(att.id)
    setDownloadError(null)
    try {
      const f = formations[att.formation_id]
      const { data: attExtra } = await supabase
        .from("attestations")
        .select("nb_modules")
        .eq("id", att.id)
        .single()

      await downloadAttestation({
        prenom: profil?.prenom ?? userEmail.split("@")[0] ?? "",
        nom: profil?.nom ?? "",
        formation_titre: f?.titre ?? "Formation",
        formation_categorie: f?.categorie ?? "",
        duree_heures: dureeHeuresFromMinutes(f?.duree_estimee_minutes ?? 0),
        date_obtention: att.created_at,
        modules_completes: attExtra?.nb_modules ?? 0,
        modules_total: attExtra?.nb_modules ?? 0,
        institution_nom: institution ?? "",
        numero_verification: numeroAttestation(att.id),
        profil_id: att.profil_id,
        formation_slug: f?.slug,
        attestation_id: att.id,
      })
    } catch (e) {
      console.error("Erreur téléchargement PDF:", e)
      setDownloadError("Erreur lors de la génération : réessayez dans quelques instants")
    } finally {
      setDownloadingId(null)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <p className="text-[#1B2D5B] text-sm">Chargement...</p>
      </div>
    )
  }

  const nb = attestations.length
  const sousTitre = queryError
    ? "Erreur de chargement"
    : nb === 0
    ? "Aucune attestation pour le moment."
    : `${nb} attestation${nb > 1 ? "s" : ""} obtenue${nb > 1 ? "s" : ""}`

  return (
    <div className="min-h-screen bg-cream flex overflow-x-hidden">
      <Sidebar pageActive="attestations" institution={institution} />

      <main className="flex-1 flex flex-col pb-20 md:pb-0">
        <PageHeader titre="Mes attestations" sousTitre={sousTitre} />

        <div className="flex-1 p-8">

        {queryError && (
          <div className="bg-red-50 border border-red-200 rounded-sm p-4 max-w-2xl mb-6">
            <p className="text-sm font-semibold text-red-700 mb-1">Erreur technique</p>
            <p className="text-xs text-red-600 font-mono">{queryError}</p>
          </div>
        )}

        {downloadError && (
          <div className="bg-orange-50 border border-orange-200 rounded-sm p-4 max-w-2xl mb-6 flex items-start gap-3">
            <svg className="flex-shrink-0 mt-0.5" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <p className="text-sm text-orange-700">{downloadError}</p>
          </div>
        )}

        {!queryError && nb === 0 ? (
          <div className="bg-white rounded-sm border border-navy/10 shadow-sm p-16 text-center max-w-lg">
            <div className="w-16 h-16 rounded-full bg-[#3DBFA0]/10 flex items-center justify-center mx-auto mb-4">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3DBFA0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10 9 9 9 8 9"/>
              </svg>
            </div>
            <h3 className="text-lg font-serif font-normal text-[#1B2D5B] mb-2">Aucune attestation</h3>
            <p className="text-ink/70 text-sm mb-6">
              Terminez une formation pour obtenir votre première attestation.
            </p>
            <a
              href="/formations"
              className="inline-flex items-center gap-1 text-sm font-medium text-emerald-ink hover:underline"
            >
              Voir les formations →
            </a>
          </div>
        ) : (
          <div className="flex flex-col gap-4 max-w-3xl">
            {attestations.map(function (att) {
              const f = formations[att.formation_id]
              const isDownloading = downloadingId === att.id
              const bilanHref = f?.slug ? `/formations/${f.slug}/bilan` : null
              return (
                <div
                  key={att.id}
                  className="bg-white rounded-sm border border-navy/10 shadow-sm overflow-hidden"
                >
                  <div className="h-1 bg-gradient-to-r from-[#1B2D5B] to-[#3DBFA0]" />
                  <div className="p-6 flex items-center justify-between gap-6">

                    {bilanHref ? (
                      <a
                        href={bilanHref}
                        className="flex items-center gap-5 min-w-0 flex-1 group"
                      >
                        <div className="w-12 h-12 rounded-sm bg-[#3DBFA0]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#3DBFA0]/20 transition-colors">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3DBFA0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="8" r="6"/>
                            <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
                          </svg>
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-base font-serif font-normal text-[#1B2D5B] truncate group-hover:text-emerald-ink transition-colors">
                            {f ? f.titre : "Formation"}
                          </h3>
                          <div className="flex flex-wrap items-center gap-3 mt-1">
                            <span className="text-xs text-ink/70">
                              Obtenu le {formatDate(att.created_at)}
                            </span>
                            <span className="text-gray-200 text-xs">·</span>
                            <span className="text-xs text-ink/70">
                              {f ? dureeHeuresFromMinutes(f.duree_estimee_minutes) : "—"}
                            </span>
                            <span className="text-gray-200 text-xs">·</span>
                            <span className="text-xs font-mono text-emerald-ink">
                              {numeroAttestation(att.id)}
                            </span>
                          </div>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-center gap-5 min-w-0 flex-1">
                        <div className="w-12 h-12 rounded-sm bg-[#3DBFA0]/10 flex items-center justify-center flex-shrink-0">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3DBFA0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="8" r="6"/>
                            <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
                          </svg>
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-base font-serif font-normal text-[#1B2D5B] truncate">
                            {f ? f.titre : "Formation"}
                          </h3>
                          <div className="flex flex-wrap items-center gap-3 mt-1">
                            <span className="text-xs text-ink/70">
                              Obtenu le {formatDate(att.created_at)}
                            </span>
                            <span className="text-gray-200 text-xs">·</span>
                            <span className="text-xs text-ink/70">
                              {f ? dureeHeuresFromMinutes(f.duree_estimee_minutes) : "—"}
                            </span>
                            <span className="text-gray-200 text-xs">·</span>
                            <span className="text-xs font-mono text-emerald-ink">
                              {numeroAttestation(att.id)}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    <button
                      onClick={() => handleDownload(att)}
                      disabled={isDownloading}
                      className="flex items-center gap-2 px-4 py-2 rounded-sm bg-[#1B2D5B] text-white text-xs uppercase tracking-[0.12em] font-semibold hover:bg-navy-deep transition-colors flex-shrink-0 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isDownloading ? (
                        <>
                          <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                          </svg>
                          Génération...
                        </>
                      ) : (
                        <>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                            <polyline points="7 10 12 15 17 10"/>
                            <line x1="12" y1="15" x2="12" y2="3"/>
                          </svg>
                          Télécharger PDF
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
        </div>
      </main>
      <BottomNav pageActive="attestations" institution={institution} />
    </div>
  )
}
