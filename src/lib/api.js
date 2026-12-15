// Appels à l'API depuis les composants serveur (même principe que dans le TP LibraNext)
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

export async function getCandidatures() {
  const reponse = await fetch(`${BASE_URL}/api/candidatures`, { cache: "no-store" });
  if (!reponse.ok) throw new Error("Impossible de charger les candidatures");
  return reponse.json();
}

// Renvoie une candidature, ou null si elle n'existe pas
export async function getCandidature(id) {
  const reponse = await fetch(`${BASE_URL}/api/candidatures/${id}`, { cache: "no-store" });
  if (reponse.status === 404) return null;
  if (!reponse.ok) throw new Error("Impossible de charger la candidature");
  return reponse.json();
}
