import { FaqJsonLd } from "@/components/faq-jsonld"
import { questionsLicenceV2 } from "@/components/tarifs-questions-v2"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Container, H2, Section, Souligne } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"

/**
 * Version éditoriale de `TarifsQuestionsV2`. La liste `questionsLicenceV2`
 * alimente toujours à la fois l'accordéon et le balisage FAQPage.
 */
export function QuestionsTarifs() {
  return (
    <Section fond="cream">
      <FaqJsonLd questions={questionsLicenceV2} />
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <H2 className="lg:sticky lg:top-32">
              <Souligne texte="Questions sur la licence" mot="licence" />
            </H2>
          </Reveal>
          <Reveal className="lg:col-span-8" delai={100}>
            <Accordion type="single" collapsible className="w-full border-t border-navy/15">
              {questionsLicenceV2.map((q) => (
                <AccordionItem key={q.id} value={q.id} className="border-navy/15">
                  <AccordionTrigger className="py-6 text-left font-serif text-lg font-normal text-navy hover:text-emerald-ink hover:no-underline focus-visible:ring-emerald/50 sm:text-xl">
                    {q.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-base leading-relaxed text-ink/75">
                    {q.reponse}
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
