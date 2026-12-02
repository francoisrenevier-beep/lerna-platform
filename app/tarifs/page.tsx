import type { Metadata } from "next"

import { metadataV2, TarifsPageV2 } from "@/components/tarifs/tarifs-page-v2"

// La route /tarifs est branchée sur la grille « 2 CHF par ETP et par mois »
// (`lib/pricing/tarifs`). L'ancienne page, sur le barème socle + taux par ETP,
// est conservée dans `components/tarifs/tarifs-page-v1` (dépréciée, non routée).

export const metadata: Metadata = metadataV2

export default function TarifsPage() {
  return <TarifsPageV2 />
}
