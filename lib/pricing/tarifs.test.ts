import { describe, expect, it } from "vitest"

import {
  arrondirEtp,
  calculerTarifEtp,
  ETP_ROUNDING_STEP,
  ETP_UPDATE_THRESHOLD,
  formaterMontant,
  formaterPourcentage,
  lireEtp,
  MAX_ETP_SELF_SERVICE,
  MIN_ANNUAL_PRICE,
  PRICE_GUARANTEE_YEARS,
  PRICE_PER_ETP_MONTH,
  PRICE_PER_ETP_YEAR,
  SIGNATURE_MIN_ETP,
} from "./tarifs"

// Valeurs arrêtées avec la direction, écrites en clair et non dérivées des
// constantes : un test qui recalculerait la grille avec la formule du module
// validerait n'importe quelle erreur.
describe("constantes de la grille", () => {
  it("correspondent à la politique tarifaire publiée", () => {
    expect(PRICE_PER_ETP_YEAR).toBe(24)
    expect(PRICE_PER_ETP_MONTH).toBe(2)
    expect(MIN_ANNUAL_PRICE).toBe(500)
    expect(ETP_ROUNDING_STEP).toBe(10)
    expect(MAX_ETP_SELF_SERVICE).toBe(400)
    expect(SIGNATURE_MIN_ETP).toBe(30)
    expect(PRICE_GUARANTEE_YEARS).toBe(3)
    expect(ETP_UPDATE_THRESHOLD).toBe(0.1)
  })
})

const CAS = [
  { etp: 7, retenus: 10, prix: 500, signature: false },
  { etp: 20, retenus: 20, prix: 500, signature: false },
  { etp: 25, retenus: 30, prix: 720, signature: true },
  { etp: 87, retenus: 90, prix: 2160, signature: true },
  { etp: 150, retenus: 150, prix: 3600, signature: true },
  { etp: 400, retenus: 400, prix: 9600, signature: true },
] as const

describe("calculerTarifEtp — cas de référence", () => {
  it.each(CAS)(
    "$etp ETP → $retenus retenus, $prix CHF, signature $signature",
    ({ etp, retenus, prix, signature }) => {
      const tarif = calculerTarifEtp(etp)
      expect(tarif.surDevis).toBe(false)
      if (tarif.surDevis) return

      expect(tarif.etpRetenus).toBe(retenus)
      expect(tarif.prixAnnuel).toBe(prix)
      expect(tarif.signatureIncluse).toBe(signature)
      expect(tarif.prixMensuelParEtp).toBe(2)
    }
  )

  it("401 ETP → devis, sans prix", () => {
    expect(calculerTarifEtp(401)).toEqual({ surDevis: true, etpDeclares: 401 })
  })
})

describe("calculerTarifEtp — règles", () => {
  it("accepte les décimales et arrondit à la dizaine supérieure", () => {
    expect(arrondirEtp(12.5)).toBe(20)
    expect(arrondirEtp(0.4)).toBe(10)
    expect(arrondirEtp(30)).toBe(30)
    expect(arrondirEtp(30.01)).toBe(40)
  })

  it("bascule sur devis dès que l'effectif retenu dépasse 400", () => {
    expect(calculerTarifEtp(400).surDevis).toBe(false)
    expect(calculerTarifEtp(400.5).surDevis).toBe(true)
  })

  it("n'arrondit jamais le prix à la centaine", () => {
    const tarif = calculerTarifEtp(87)
    if (tarif.surDevis) throw new Error("87 ETP devrait être chiffré")
    expect(tarif.prixAnnuel % 100).not.toBe(0)
  })

  it("applique 24 CHF par ETP retenu au-delà du minimum, sur tout l'intervalle", () => {
    for (let etp = 1; etp <= MAX_ETP_SELF_SERVICE; etp++) {
      const tarif = calculerTarifEtp(etp)
      if (tarif.surDevis) throw new Error(`${etp} ETP devrait être chiffré`)
      expect(tarif.prixAnnuel).toBe(Math.max(tarif.etpRetenus * 24, 500))
      expect(tarif.prixAnnuel).toBeGreaterThanOrEqual(500)
      // La promesse publique : jamais plus de 2 CHF par ETP retenu et par mois,
      // sauf quand le minimum s'applique.
      if (!tarif.minimumApplique) {
        expect(tarif.prixAnnuel / tarif.etpRetenus / 12).toBe(2)
      }
    }
  })

  it("signale le minimum appliqué jusqu'à 20 ETP retenus", () => {
    const vingt = calculerTarifEtp(20)
    const trente = calculerTarifEtp(21)
    if (vingt.surDevis || trente.surDevis) throw new Error("devrait être chiffré")
    expect(vingt.minimumApplique).toBe(true)
    expect(trente.minimumApplique).toBe(false)
  })

  it("rejette une valeur nulle, négative ou non finie", () => {
    expect(() => calculerTarifEtp(0)).toThrow(RangeError)
    expect(() => calculerTarifEtp(-5)).toThrow(RangeError)
    expect(() => calculerTarifEtp(Number.NaN)).toThrow(RangeError)
    expect(() => calculerTarifEtp(Number.POSITIVE_INFINITY)).toThrow(RangeError)
  })
})

describe("lireEtp", () => {
  it("lit les entiers et les décimales, avec point ou virgule", () => {
    expect(lireEtp("87")).toBe(87)
    expect(lireEtp(" 12,5 ")).toBe(12.5)
    expect(lireEtp("12.5")).toBe(12.5)
  })

  it("renvoie null pour une saisie vide, nulle, négative ou non numérique", () => {
    expect(lireEtp("")).toBeNull()
    expect(lireEtp("0")).toBeNull()
    expect(lireEtp("-3")).toBeNull()
    expect(lireEtp("abc")).toBeNull()
  })
})

describe("formatage", () => {
  it("sépare les milliers par une apostrophe suisse", () => {
    expect(formaterMontant(2160)).toBe("2’160")
    expect(formaterMontant(9600)).toBe("9’600")
    expect(formaterMontant(500)).toBe("500")
  })

  it("affiche le seuil de variation en pourcent", () => {
    expect(formaterPourcentage(ETP_UPDATE_THRESHOLD)).toBe("10 %")
  })
})
