// "Base de données" simulée : un fichier JSON lu et réécrit par les Route Handlers.
// Plus tard, ces fonctions pourront être remplacées par des appels à une API Spring Boot.
import { promises as fs } from "fs";
import path from "path";
import { STATUTS, TYPES } from "@/lib/constantes";

const FICHIER = path.join(process.cwd(), "src", "data", "candidatures.json");

export async function lireCandidatures() {
  const contenu = await fs.readFile(FICHIER, "utf-8");
  return JSON.parse(contenu);
}

export async function ecrireCandidatures(candidatures) {
  await fs.writeFile(FICHIER, JSON.stringify(candidatures, null, 2));
}

// Vérifie les données envoyées par le formulaire.
// Renvoie un objet { champ: "message" } (vide si tout est correct).
export function valider(donnees) {
  const erreurs = {};
  if (!donnees.entreprise?.trim()) erreurs.entreprise = "L'entreprise est obligatoire";
  if (!donnees.poste?.trim()) erreurs.poste = "Le poste est obligatoire";
  if (!TYPES.includes(donnees.type)) erreurs.type = "Type de contrat invalide";
  if (!STATUTS.includes(donnees.statut)) erreurs.statut = "Statut invalide";
  return erreurs;
}

// Ne garde que les champs connus, pour ne pas enregistrer n'importe quoi
export function nettoyer(donnees) {
  return {
    entreprise: donnees.entreprise?.trim() ?? "",
    poste: donnees.poste?.trim() ?? "",
    type: donnees.type,
    statut: donnees.statut,
    lieu: donnees.lieu?.trim() ?? "",
    lien: donnees.lien?.trim() ?? "",
    date: donnees.date ?? "",
    notes: donnees.notes?.trim() ?? "",
  };
}
