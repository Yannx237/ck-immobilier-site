const fcfa = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 });

const NARROW_NBSP = String.fromCharCode(0x202f);
const NBSP = String.fromCharCode(0xa0);

// Intl insère des espaces fines insécables : on les remplace par des espaces insécables classiques
// pour un rendu identique quelle que soit la police.
export const formatAmount = (amount: number) => fcfa.format(amount).replaceAll(NARROW_NBSP, NBSP);

// Prix compact pour les pastilles de la carte : 350M, 200k, 5k.
export const formatShortAmount = (amount: number) => {
  if (amount >= 1_000_000) return `${fcfa.format(amount / 1_000_000)}M`;
  if (amount >= 1_000) return `${fcfa.format(amount / 1_000)}k`;
  return fcfa.format(amount);
};

// Le franc CFA (XAF) est arrimé à l'euro à taux fixe : 1 € = 655,957 FCFA.
export const XAF_PER_EUR = 655.957;
export const formatEuro = (amountXaf: number) =>
  new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(Math.round(amountXaf / XAF_PER_EUR)).replaceAll(NARROW_NBSP, NBSP);
