"use client"

import { questions } from "@/components/faq-directeurs"
import { FaqJsonLd } from "@/components/faq-jsonld"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { CardLink, Container, H2, Section, Souligne, type Fond } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"

/**
 * Version éditoriale de `FaqDirecteurs`. Même liste, même `limit`, même
 * balisage FAQPage construit à partir de la liste effectivement rendue.
 */
export function FaqEditoriale({ limit, fond = "cream" }: { limit?: number; fond?: Fond }) {
  const liste = limit !== undefined ? questions.slice(0, limit) : questions

  return (
    <Section fond={fond}>
      <FaqJsonLd questions={liste} />
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <H2>
                <Souligne texte="Questions fréquentes" mot="fréquentes" />
              </H2>
              <p className="mt-6 text-lg leading-relaxed text-ink/75">
                Ce que les directions et coordinateur·trices de formation nous demandent le plus
                souvent
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-8" delai={100}>
            <Accordion type="single" collapsible className="w-full border-t border-navy/15">
              {liste.map((q) => (
                <AccordionItem key={q.id} value={q.id} className="border-navy/15">
                  <AccordionTrigger className="py-6 text-left font-serif text-lg font-normal text-navy hover:text-emerald-ink hover:no-underline focus-visible:ring-emerald/50 sm:text-xl">
                    {q.question}
                  </AccordionTrigger>
                  {/* whitespace-pre-line : les réponses séparent leurs paragraphes par \n\n. */}
                  <AccordionContent className="whitespace-pre-line pb-6 text-base leading-relaxed text-ink/75">
                    {q.reponse}
                    {q.lien && (
                      <CardLink href={q.lien.href} className="mt-4 flex">
                        {`${q.lien.libelle} →`}
                      </CardLink>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
