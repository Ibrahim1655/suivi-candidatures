import { NextResponse } from "next/server";
import { ecrireCandidatures, lireCandidatures, nettoyer, valider } from "@/lib/store";

// GET /api/candidatures?statut=Entretien&type=Stage
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const statut = searchParams.get("statut");
  const type = searchParams.get("type");

  let resultat = await lireCandidatures();
  if (statut) resultat = resultat.filter((c) => c.statut === statut);
  if (type) resultat = resultat.filter((c) => c.type === type);

  return NextResponse.json(resultat);
}

// POST /api/candidatures : crée une candidature
export async function POST(request) {
  const donnees = await request.json();
  const erreurs = valider(donnees);
  if (Object.keys(erreurs).length > 0) {
    return NextResponse.json({ message: "Données invalides", erreurs }, { status: 400 });
  }

  const candidatures = await lireCandidatures();
  const id = Math.max(0, ...candidatures.map((c) => c.id)) + 1;
  const nouvelle = { id, ...nettoyer(donnees) };

  candidatures.push(nouvelle);
  await ecrireCandidatures(candidatures);

  return NextResponse.json(nouvelle, { status: 201 });
}
