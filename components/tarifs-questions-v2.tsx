import {
  conditionsLicenceV2,
  formationSignature,
  grilleTarifaire,
} from "@/content/site"
import {
  calculerTarifEtp,
  ETP_EXEMPLE,
  formaterMontant,
  MAX_ETP_SELF_SERVICE,
  SIGNATURE_MIN_ETP,
} from "@/lib/pricing/tarifs"
import { FaqJsonLd } from "@/components/faq-jsonld"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

/**
 * Section « Questions sur la licence » de /tarifs, grille 2 CHF par ETP.
 *
 * Remplace `TarifsQuestions` (ancien barème, déprécié). La même liste alimente
 * l'accordéon et le balisage FAQPage : le JSON-LD ne peut pas annoncer une
 * question absente de la page. Tous les chiffres viennent de
 * `lib/pricing/tarifs`, toutes les règles de `content/site`.
 */

const exemple = calculerTarifEtp(ETP_EXEMPLE)
const phraseExemple = exemple.surDevis
  ? ""
  : ` Par exemple, un établissement de ${ETP_EXEMPLE} ETP est compté ${exemple.etpRetenus} ETP, soit ${formaterMontant(exemple.prixAnnuel)} CHF par an.`

export const questionsLicenceV2 = [
  {
    id: "calcul",
    question: "Comment le prix est-il calculé ?",
    reponse: `${grilleTarifaire.tarifPhrase} ${grilleTarifaire.assietteDetail}${phraseExemple} Au-delà de ${MAX_ETP_SELF_SERVICE} ETP, l'offre est établie sur devis.`,
  },
  {
    id: "assiette",
    question: "Quels collaborateurs sont comptés ?",
    reponse: `${grilleTarifaire.assietteDetail} Apprentis, stagiaires et personnel remplaçant ou sur appel ont accès à la plateforme sans frais supplémentaires.`,
  },
  {
    id: "effectif-evolution",
    question:
      "Le prix change-t-il si nous engageons du personnel en cours d'année ?",
    reponse: `Non. ${grilleTarifaire.stabilite}`,
  },
  {
    id: "augmentation",
    question: "Le tarif peut-il augmenter ?",
    reponse: `${grilleTarifaire.garantie} ${grilleTarifaire.duree}`,
  },
  {
    id: "signature-petites-structures",
    question:
      "La formation signature est-elle incluse pour les petites structures ?",
    reponse: `Elle est incluse dans la licence dès ${SIGNATURE_MIN_ETP} ETP retenus. En dessous, elle est proposée en option, sur devis. L'accès au catalogue, les attestations et le suivi pour la direction sont les mêmes pour tous les établissements, quelle que soit leur taille.`,
  },
  ...conditionsLicenceV2.map((condition) => ({
    id: condition.id,
    question: condition.question,
    reponse: condition.reponse,
  })),
  {
    id: "licences-utilisateur",
    question: "Faut-il des licences par utilisateur ?",
    reponse:
      "Non. La licence est établie pour l'établissement et couvre tous vos collaborateurs, sans compte nominatif à gérer.",
  },
  {
    id: "signature-nature",
    question: "Qu'est-ce que la formation signature ?",
    reponse: `${formationSignature.definition} ${formationSignature.inclusionComplete} Le rythme est d'${formationSignature.rythme}, ouverte ${formationSignature.disponibilite}, pour une enveloppe de ${formationSignature.enveloppe} de travail.`,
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
      "Le contenu vous est remis sous forme de document complet, avec les ressources associées. Vous en conservez l'usage libre au sein de votre établissement. Seuls l'hébergement en ligne, le suivi des parcours et les attestations cessent avec la licence.",
  },
  {
    id: "hebergement-donnees",
    question: "Où sont hébergées les données ?",
    reponse:
      "Les données sont hébergées en Europe, sur une infrastructure conforme au RGPD et à la nLPD. Aucune donnée n'est utilisée à d'autres fins que le fonctionnement de la plateforme.",
  },
]

export function TarifsQuestionsV2() {
  return (
    <section className="bg-[#F8FAFC] py-16 sm:py-24">
      <FaqJsonLd questions={questionsLicenceV2} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-[#1B2D5B] sm:text-3xl">
          Questions sur la licence
        </h2>

        <div className="mt-10 rounded-2xl border border-border bg-card px-6 sm:px-8">
          <Accordion type="single" collapsible className="w-full">
            {questionsLicenceV2.map((q) => (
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
