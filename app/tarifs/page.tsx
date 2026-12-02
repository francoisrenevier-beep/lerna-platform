import type { Metadata } from "next"

import { metadataV2 } from "@/components/tarifs/tarifs-page-v2"
import { TarifsPageV3 } from "@/components/tarifs/tarifs-page-v3"

// La route /tarifs est branchée sur la grille « 2 CHF par ETP et par mois »
// (`lib/pricing/tarifs`). L'ancienne page, sur le barème socle + taux par ETP,
// est conservée dans `components/tarifs/tarifs-page-v1` (dépréciée, non routée).
// Habillage : `TarifsPageV3`, version éditoriale de `TarifsPageV2` (mêmes
// textes, mêmes métadonnées). V2 reste en place jusqu'à validation finale.

export const metadata: Metadata = metadataV2

export default function TarifsPage() {
  return <TarifsPageV3 />
}
