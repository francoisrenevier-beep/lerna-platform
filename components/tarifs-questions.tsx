import { conditionsLicence, formationSignature } from "@/content/site"
import { TARIF_PUBLIC_AFFICHE } from "@/lib/tarifs"
import { FaqJsonLd } from "@/components/faq-jsonld"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

/**
 * Section « Questions sur la licence » de la page /tarifs.
 *
 * Distincte de `FaqDirecteurs`, qui répond aux questions pédagogiques et
 * d'usage sur /faq et /institutions : celle-ci ne traite que du contrat et de
 * la formation signature. Deux listes séparées évitent d'imposer aux visiteurs
 * de /tarifs une FAQ générale, et à ceux de /faq des questions de facturation.
 *
 * Les questions qui ne valent qu'avec un barème publié — les conditions de la
 * licence reprises de `content/site`, et la règle de stabilité tarifaire portée
 * par « effectif-evolution » — suivent l'interrupteur `TARIF_PUBLIC_AFFICHE` :
 * annoncer qu'un tarif est garanti, réexaminé ou facturé au prorata n'a pas de
 * sens tant qu'aucun montant n'est publié. Elles reviennent avec le barème.
 *
 * Restent affichées les questions qui portent sur la prestation elle-même, et
 * que le masquage du tarif ne touche pas.
 *
 * Les conditions de la licence sont écrites une seule fois dans `content/site`,
 * et alimentent à la fois cet accordéon, son balisage FAQPage et la section
 * « Conditions » de la page.
 */
const questionsTarifaires = [
  ...conditionsLicence.map((condition) => ({
    id: condition.id,
    question: condition.question,
    reponse: condition.reponse,
  })),
  {
    id: "effectif-evolution",
    question: "Que se passe-t-il si notre effectif évolue ?",
    reponse:
      "Le tarif n'est réexaminé qu'au renouvellement, et uniquement si l'effectif de l'institution a varié de plus de vingt pour cent.",
  },
]

const questions = [
  ...(TARIF_PUBLIC_AFFICHE ? questionsTarifaires : []),
  {
    id: "licences-utilisateur",
    question: "Faut-il acheter des licences par utilisateur ?",
    reponse:
      "Non. La licence est institutionnelle et couvre tous vos collaborateurs.",
  },
  {
    id: "signature-nature",
    question: "Qu'est-ce que la formation signature comprise dans la licence ?",
    reponse: `${formationSignature.definition} Elle est comprise dans toute licence : ${formationSignature.rythme}, ouverte ${formationSignature.disponibilite}, pour une enveloppe de ${formationSignature.enveloppe} de travail.`,
  },
  {
    id: "delai-signature",
    question: "Quand pouvons-nous demander notre formation signature ?",
    reponse: formationSignature.reponseDelai,
  },
  {
    id: "fin-de-licence",
    question: "Que deviennent nos contenus si nous arrêtons ?",
    reponse:
      "Le contenu vous est remis sous forme de document complet, avec les ressources associées. Vous en conservez l'usage libre au sein de votre institution. Seuls l'hébergement en ligne, le suivi des parcours et les attestations cessent avec la licence.",
  },
  {
    id: "hebergement-donnees",
    question: "Où sont hébergées les données ?",
    reponse:
      "Les données sont hébergées en Europe, sur une infrastructure conforme au RGPD et à la nLPD. Aucune donnée n'est utilisée à d'autres fins que le fonctionnement de la plateforme.",
  },
]

/** @deprecated Ancien barème. Remplacé par `TarifsQuestionsV2` (`components/tarifs-questions-v2`). */
export function TarifsQuestions() {
  return (
    <section className="bg-[#F8FAFC] py-16 sm:py-24">
      <FaqJsonLd questions={questions} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-[#1B2D5B] sm:text-3xl">
          Questions sur la licence
        </h2>

        <div className="mt-10 rounded-2xl border border-border bg-card px-6 sm:px-8">
          <Accordion type="single" collapsible className="w-full">
            {questions.map((q) => (
              <AccordionItem key={q.id} value={q.id}>
                <AccordionTrigger className="py-5 text-left text-base font-semibold text-[#1B2D5B] hover:text-[#3DBFA0] hover:no-underline">
                  {q.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 leading-relaxed text-muted-foreground">
                  {q.reponse}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
