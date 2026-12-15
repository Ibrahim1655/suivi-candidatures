import { NextResponse } from "next/server";
import { ecrireCandidatures, lireCandidatures, nettoyer, valider } from "@/lib/store";

const introuvable = () =>
  NextResponse.json({ message: "Candidature introuvable" }, { status: 404 });

// GET /api/candidatures/3
export async function GET(_request, { params }) {
  const { id } = await params;
  const candidatures = await lireCandidatures();
  const candidature = candidatures.find((c) => c.id === Number(id));
  if (!candidature) return introuvable();
  return NextResponse.json(candidature);
}

// PATCH /api/candidatures/3 : modifie une partie des champs (ex. { statut: "Entretien" })
export async function PATCH(request, { params }) {
  const { id } = await params;
  const candidatures = await lireCandidatures();
  const index = candidatures.findIndex((c) => c.id === Number(id));
  if (index === -1) return introuvable();

  const modifiee = { ...candidatures[index], ...(await request.json()) };
  const erreurs = valider(modifiee);
  if (Object.keys(erreurs).length > 0) {
    return NextResponse.json({ message: "Données invalides", erreurs }, { status: 400 });
  }

  // Date de candidature renseignée automatiquement au passage en « Postulé »
  if (modifiee.statut === "Postulé" && !modifiee.date) {
    modifiee.date = new Date().toISOString().slice(0, 10);
  }

  candidatures[index] = { id: Number(id), ...nettoyer(modifiee) };
  await ecrireCandidatures(candidatures);
  return NextResponse.json(candidatures[index]);
}

// DELETE /api/candidatures/3
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const candidatures = await lireCandidatures();
  const restantes = candidatures.filter((c) => c.id !== Number(id));
  if (restantes.length === candidatures.length) return introuvable();

  await ecrireCandidatures(restantes);
  return new NextResponse(null, { status: 204 });
}
