import Link from "next/link";
import { formaterDate } from "@/lib/constantes";

// Props : candidature, peutReculer, peutAvancer, onDeplacer(sens)
export default function CandidatureCard({ candidature, peutReculer, peutAvancer, onDeplacer }) {
  return (
    <div className="card carte-candidature shadow-sm mb-2">
      <div className="card-body p-3">
        <h3 className="h6 card-title mb-1">
          <Link href={`/candidatures/${candidature.id}`} className="stretched-link text-decoration-none text-dark">
            {candidature.entreprise}
          </Link>
        </h3>
        <p className="card-subtitle small text-body-secondary mb-2">{candidature.poste}</p>
        <span className={`badge ${candidature.type === "Stage" ? "text-bg-info" : "text-bg-dark"} me-1`}>
          {candidature.type}
        </span>
        {candidature.lieu && <span className="small text-body-secondary">📍 {candidature.lieu}</span>}
        {candidature.date && candidature.statut !== "À postuler" && (
          <p className="small text-body-secondary mt-2 mb-0">Envoyée le {formaterDate(candidature.date)}</p>
        )}
      </div>
      {/* position-relative + z-index : les boutons restent cliquables malgré le stretched-link */}
      <div className="card-footer bg-white d-flex justify-content-between p-1 position-relative" style={{ zIndex: 2 }}>
        <button className="btn btn-sm btn-light" disabled={!peutReculer} onClick={() => onDeplacer(-1)} aria-label="Statut précédent">
          ←
        </button>
        <button className="btn btn-sm btn-light" disabled={!peutAvancer} onClick={() => onDeplacer(1)} aria-label="Statut suivant">
          →
        </button>
      </div>
    </div>
  );
}
