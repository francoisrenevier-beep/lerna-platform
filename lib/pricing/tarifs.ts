// ─────────────────────────────────────────────────────────────────────────────
// Grille tarifaire Learna — source unique de vérité.
//
// Remplace le barème « socle + taux par ETP » de `lib/tarifs` (déprécié). Toute
// la page /tarifs, sa FAQ et les textes publics qui citent une règle tarifaire
// dérivent de ce module : aucun montant ne s'écrit en clair ailleurs.
//
// Tarif unique : 2 CHF par ETP et par mois, soit 24 CHF par ETP et par an, sur
// le total des ETP de l'établissement arrondi à la dizaine supérieure, avec un
// minimum annuel par établissement. Le prix n'est jamais arrondi : la promesse
// « 2 CHF par ETP et par mois » doit rester exacte au franc près.
// ─────────────────────────────────────────────────────────────────────────────

/** Prix annuel par ETP, en CHF. */
export const PRICE_PER_ETP_YEAR = 24

/** Prix mensuel par ETP, en CHF. Dérivé : 24 / 12 = 2. */
export const PRICE_PER_ETP_MONTH = PRICE_PER_ETP_YEAR / 12

/** Prix annuel minimum par établissement, en CHF. */
export const MIN_ANNUAL_PRICE = 500

/** Le nombre d'ETP déclaré est arrondi au multiple supérieur de ce pas. */
export const ETP_ROUNDING_STEP = 10

/** Au-delà de cet effectif retenu, aucun prix n'est affiché : offre sur devis. */
export const MAX_ETP_SELF_SERVICE = 400

/** Effectif retenu à partir duquel la formation signature est incluse. */
export const SIGNATURE_MIN_ETP = 30

/** Durée de garantie du tarif par ETP pour les établissements qui renouvellent. */
export const PRICE_GUARANTEE_YEARS = 3

/**
 * Variation d'effectif au-delà de laquelle l'effectif est mis à jour au
 * renouvellement. En dessous, l'effectif fixé à la signature est reconduit.
 */
export const ETP_UPDATE_THRESHOLD = 0.1

/** Effectif proposé par défaut dans le simulateur (l'exemple de la page). */
export const ETP_EXEMPLE = 87

// ─── Calcul ──────────────────────────────────────────────────────────────────

export type TarifEtpDevis = {
  surDevis: true
  /** ETP déclarés, tels que saisis. */
  etpDeclares: number
}

export type TarifEtpChiffre = {
  surDevis: false
  /** ETP déclarés, tels que saisis. */
  etpDeclares: number
  /** ETP retenus pour le calcul : arrondis à la dizaine supérieure. */
  etpRetenus: number
  /** Prix annuel, en CHF. Jamais arrondi à la centaine. */
  prixAnnuel: number
  /** Prix mensuel par ETP, en CHF : toujours `PRICE_PER_ETP_MONTH`. */
  prixMensuelParEtp: number
  /** Vrai si le prix annuel est porté au minimum par établissement. */
  minimumApplique: boolean
  /** Vrai si la formation signature est incluse (dès `SIGNATURE_MIN_ETP`). */
  signatureIncluse: boolean
}

export type TarifEtp = TarifEtpDevis | TarifEtpChiffre

/** Arrondit un effectif déclaré à la dizaine supérieure : 87 → 90, 7 → 10. */
export function arrondirEtp(etp: number): number {
  return Math.ceil(etp / ETP_ROUNDING_STEP) * ETP_ROUNDING_STEP
}

/**
 * Tarif annuel d'un établissement pour un nombre d'ETP déclaré.
 *
 * Fonction pure. Accepte les décimales (12,5 ETP → 20 retenus). Lève une
 * erreur pour une valeur non finie, nulle ou négative : l'interface doit
 * filtrer la saisie avant d'appeler le calcul (voir `lireEtp`).
 */
export function calculerTarifEtp(etp: number): TarifEtp {
  if (!Number.isFinite(etp) || etp <= 0) {
    throw new RangeError(`Nombre d'ETP invalide : ${etp}`)
  }

  const etpRetenus = arrondirEtp(etp)
  if (etpRetenus > MAX_ETP_SELF_SERVICE) {
    return { surDevis: true, etpDeclares: etp }
  }

  const prixBrut = etpRetenus * PRICE_PER_ETP_YEAR
  const prixAnnuel = Math.max(prixBrut, MIN_ANNUAL_PRICE)

  return {
    surDevis: false,
    etpDeclares: etp,
    etpRetenus,
    prixAnnuel,
    prixMensuelParEtp: PRICE_PER_ETP_MONTH,
    minimumApplique: prixBrut < MIN_ANNUAL_PRICE,
    signatureIncluse: etpRetenus >= SIGNATURE_MIN_ETP,
  }
}

/**
 * Lit une saisie d'ETP. Accepte la virgule décimale (« 12,5 »).
 *
 * Renvoie `null` pour une saisie vide, non numérique, nulle ou négative : le
 * simulateur n'affiche alors aucun montant plutôt qu'un chiffre faux.
 */
export function lireEtp(saisie: string): number | null {
  const normalisee = saisie.trim().replace(",", ".")
  if (normalisee === "") return null

  const valeur = Number(normalisee)
  if (!Number.isFinite(valeur) || valeur <= 0) return null
  return valeur
}

// ─── Formatage ───────────────────────────────────────────────────────────────

/**
 * Montant en francs, séparateur de milliers suisse : 2160 → « 2’160 ».
 *
 * Apostrophe typographique (U+2019), cohérente avec le reste du site.
 */
export function formaterMontant(montant: number): string {
  const entier = Math.round(montant)
  return String(entier).replace(/\B(?=(\d{3})+(?!\d))/g, "’")
}

/** Pourcentage en clair : 0.1 → « 10 % » (espace insécable). */
export function formaterPourcentage(taux: number): string {
  return `${Math.round(taux * 100)} %`
}
