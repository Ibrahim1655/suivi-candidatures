// Les colonnes du tableau, dans l'ordre d'avancement d'une candidature
export const STATUTS = ["À postuler", "Postulé", "Entretien", "Offre", "Refusé"];

export const TYPES = ["Stage", "Alternance"];

// Classes Tailwind associées à chaque statut
// (écrites en entier pour que Tailwind les détecte dans le code)
export const STYLES = {
  "À postuler": { point: "bg-slate-400", badge: "bg-slate-100 text-slate-700", bordure: "border-l-slate-300", barre: "bg-slate-400" },
  "Postulé": { point: "bg-indigo-500", badge: "bg-indigo-50 text-indigo-700", bordure: "border-l-indigo-400", barre: "bg-indigo-500" },
  "Entretien": { point: "bg-amber-500", badge: "bg-amber-50 text-amber-700", bordure: "border-l-amber-400", barre: "bg-amber-500" },
  "Offre": { point: "bg-emerald-500", badge: "bg-emerald-50 text-emerald-700", bordure: "border-l-emerald-400", barre: "bg-emerald-500" },
  "Refusé": { point: "bg-rose-500", badge: "bg-rose-50 text-rose-700", bordure: "border-l-rose-400", barre: "bg-rose-500" },
};

// Couleurs des avatars, choisies à partir du nom de l'entreprise
const AVATARS = [
  "bg-indigo-100 text-indigo-700",
  "bg-amber-100 text-amber-700",
  "bg-emerald-100 text-emerald-700",
  "bg-rose-100 text-rose-700",
  "bg-sky-100 text-sky-700",
  "bg-violet-100 text-violet-700",
];

export function couleurAvatar(nom) {
  const somme = [...nom].reduce((total, lettre) => total + lettre.charCodeAt(0), 0);
  return AVATARS[somme % AVATARS.length];
}

export function formaterDate(date) {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
