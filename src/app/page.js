import Link from "next/link";
import { getCandidatures } from "@/lib/api";
import { COULEURS, STATUTS } from "@/lib/constantes";

export default async function HomePage() {
  const candidatures = await getCandidatures();

  const envoyees = candidatures.filter((c) => c.statut !== "À postuler");
  const entretiens = candidatures.filter((c) => c.statut === "Entretien" || c.statut === "Offre");
  const tauxEntretien = envoyees.length
    ? Math.round((entretiens.length / envoyees.length) * 100)
    : 0;

  return (
    <main className="container py-4">
      <div className="p-5 mb-4 bg-white rounded-3 shadow-sm">
        <h1 className="fw-bold">Suivi de candidatures</h1>
        <p className="lead text-body-secondary mb-4">
          Organisez votre recherche de stage et d&apos;alternance : ajoutez vos candidatures et
          faites-les avancer de colonne en colonne jusqu&apos;à l&apos;offre.
        </p>
        <Link href="/candidatures" className="btn btn-primary btn-lg me-2">
          Voir le tableau
        </Link>
        <Link href="/candidatures/nouvelle" className="btn btn-outline-secondary btn-lg">
          Ajouter une candidature
        </Link>
      </div>

      <div className="row row-cols-2 row-cols-lg-4 g-3 mb-4">
        <Indicateur titre="Candidatures suivies" valeur={candidatures.length} />
        <Indicateur titre="Envoyées" valeur={envoyees.length} />
        <Indicateur titre="Taux d'entretien" valeur={`${tauxEntretien} %`} />
        <Indicateur titre="Offres" valeur={candidatures.filter((c) => c.statut === "Offre").length} />
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <h2 className="h5 mb-3">Répartition par statut</h2>
          {STATUTS.map((statut) => {
            const nombre = candidatures.filter((c) => c.statut === statut).length;
            const pourcentage = candidatures.length ? (nombre / candidatures.length) * 100 : 0;
            return (
              <div key={statut} className="d-flex align-items-center gap-3 mb-2">
                <span className="small" style={{ width: "6rem" }}>{statut}</span>
                <div className="progress flex-grow-1" role="progressbar" aria-label={statut}>
                  <div className={`progress-bar bg-${COULEURS[statut]}`} style={{ width: `${pourcentage}%` }} />
                </div>
                <span className="small fw-semibold" style={{ width: "1.5rem" }}>{nombre}</span>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}

function Indicateur({ titre, valeur }) {
  return (
    <div className="col">
      <div className="card h-100 shadow-sm">
        <div className="card-body">
          <p className="text-body-secondary small mb-1">{titre}</p>
          <p className="fs-2 fw-bold mb-0">{valeur}</p>
        </div>
      </div>
    </div>
  );
}
