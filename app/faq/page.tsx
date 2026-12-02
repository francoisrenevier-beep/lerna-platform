import type { Metadata } from "next"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { BackToTop } from "@/components/site/back-to-top"
import { CardLink, Container } from "@/components/site/primitives"
import { FaqEditoriale } from "@/components/site/sections/faq"

export const metadata: Metadata = {
  title: "Questions fréquentes | LEARNA",
  description:
    "Réponses aux questions des directions : fonctionnement, contenus, licences, formation signature adaptée à votre institution, suivi des équipes, efficacité du e-learning.",
}

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-cream">
      <SiteHeader />
      <FaqEditoriale />
      <section className="bg-mist py-16 sm:py-20">
        <Container className="text-center">
          <p className="font-serif text-xl text-navy sm:text-2xl">
            Vous ne trouvez pas la réponse à votre question&nbsp;?{" "}
          </p>
          <CardLink href="/contact" className="mt-6">
            Contactez-nous →
          </CardLink>
        </Container>
      </section>
      <SiteFooter />
      <BackToTop />
    </main>
  )
}
