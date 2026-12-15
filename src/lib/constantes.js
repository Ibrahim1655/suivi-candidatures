// Les colonnes du tableau, dans l'ordre d'avancement d'une candidature
export const STATUTS = ["À postuler", "Postulé", "Entretien", "Offre", "Refusé"];

export const TYPES = ["Stage", "Alternance"];

// Couleur Bootstrap associée à chaque statut
export const COULEURS = {
  "À postuler": "secondary",
  "Postulé": "primary",
  "Entretien": "warning",
  "Offre": "success",
  "Refusé": "danger",
};

export function formaterDate(date) {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
