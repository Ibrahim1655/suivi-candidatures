import Link from "next/link";
import { notFound } from "next/navigation";
import ActionsCandidature from "@/components/ActionsCandidature";
import { getCandidature } from "@/lib/api";
import { COULEURS, formaterDate } from "@/lib/constantes";

// Titre d'onglet dynamique : « Entreprise – Candidatures »
export async function generateMetadata({ params }) {
  const { id } = await params;
  const candidature = await getCandidature(id);
  return { title: candidature ? `${candidature.entreprise} – Candidatures` : "Introuvable" };
}

export default async function CandidaturePage({ params }) {
  const { id } = await params;
  const candidature = await getCandidature(id);
  if (!candidature) notFound();

  return (
    <main className="container py-4">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link href="/">Accueil</Link></li>
          <li className="breadcrumb-item"><Link href="/candidatures">Tableau</Link></li>
          <li className="breadcrumb-item active" aria-current="page">{candidature.entreprise}</li>
        </ol>
      </nav>

      <div className="card shadow-sm">
        <div className="card-body">
          <span className={`badge text-bg-${COULEURS[candidature.statut]} mb-2`}>{candidature.statut}</span>
          <h1 className="h2">{candidature.entreprise}</h1>
          <h2 className="h5 text-body-secondary">{candidature.poste}</h2>
          {candidature.notes && <p className="mt-3 mb-0">{candidature.notes}</p>}
        </div>
        <ul className="list-group list-group-flush">
          <li className="list-group-item"><strong>Contrat :</strong> {candidature.type}</li>
          <li className="list-group-item"><strong>Lieu :</strong> {candidature.lieu || "—"}</li>
          <li className="list-group-item"><strong>Date de candidature :</strong> {formaterDate(candidature.date)}</li>
          <li className="list-group-item">
            <strong>Offre :</strong>{" "}
            {candidature.lien ? <a href={candidature.lien} target="_blank" rel="noreferrer">voir l&apos;annonce</a> : "—"}
          </li>
        </ul>
        <div className="card-footer bg-white">
          <ActionsCandidature id={candidature.id} />
        </div>
      </div>
    </main>
  );
}
