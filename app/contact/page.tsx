import type { Metadata } from "next"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { BackToTop } from "@/components/site/back-to-top"
import { FormulaireDemo } from "@/components/site/sections/formulaire-demo"

export const metadata: Metadata = {
  title: "Demander une démonstration | LEARNA",
  description:
    "Découvrez LEARNA en 30 minutes. Nous répondons à vos questions et vous présentons la plateforme selon les besoins spécifiques de votre institution.",
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ sujet?: string }>
}) {
  // Le CTA « Discuter d'un parcours sur mesure » arrive avec ?sujet=… ; le lire
  // ici plutôt que dans le composant client garde le formulaire rendu côté
  // serveur.
  const { sujet } = await searchParams

  return (
    <main className="min-h-screen bg-cream">
      <SiteHeader />
      <FormulaireDemo sujetInitial={sujet} />
      <SiteFooter />
      <BackToTop />
    </main>
  )
}
