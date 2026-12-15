"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import CandidatureCard from "@/components/CandidatureCard";
import { COULEURS, STATUTS, TYPES } from "@/lib/constantes";

// Props : candidatures (tableau reçu de la page serveur)
export default function Tableau({ candidatures }) {
  const router = useRouter();
  const [recherche, setRecherche] = useState("");
  const [type, setType] = useState("Tous");
  const [erreur, setErreur] = useState("");

  const texte = recherche.toLowerCase();
  const affichees = candidatures.filter(
    (c) =>
      (c.entreprise.toLowerCase().includes(texte) || c.poste.toLowerCase().includes(texte)) &&
      (type === "Tous" || c.type === type)
  );

  // Fait passer une candidature dans la colonne précédente (-1) ou suivante (+1)
  async function deplacer(candidature, sens) {
    const statut = STATUTS[STATUTS.indexOf(candidature.statut) + sens];
    setErreur("");
    const reponse = await fetch(`/api/candidatures/${candidature.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ statut }),
    });
    if (!reponse.ok) {
      setErreur("Le déplacement a échoué, réessayez.");
      return;
    }
    router.refresh(); // recharge les données de la page serveur
  }

  return (
    <>
      <div className="row g-3 mb-3">
        <div className="col-md-5">
          <input
            type="search"
            className="form-control"
            placeholder="Rechercher une entreprise ou un poste…"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <select className="form-select" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="Tous">Stages et alternances</option>
            {TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="col-md-4 d-flex align-items-center justify-content-md-end text-body-secondary">
          {affichees.length} candidature(s)
        </div>
      </div>

      {erreur && <div className="alert alert-danger">{erreur}</div>}

      <div className="row row-cols-1 row-cols-md-3 row-cols-xl-5 g-3">
        {STATUTS.map((statut) => {
          const colonne = affichees.filter((c) => c.statut === statut);
          return (
            <div key={statut} className="col">
              <div className="colonne bg-white rounded-3 border p-2 h-100">
                <div className="d-flex justify-content-between align-items-center px-1 mb-2">
                  <h2 className="h6 mb-0">
                    <span className={`badge rounded-pill text-bg-${COULEURS[statut]} me-2`}>&nbsp;</span>
                    {statut}
                  </h2>
                  <span className="badge text-bg-light border">{colonne.length}</span>
                </div>

                {colonne.length === 0 && (
                  <p className="text-body-secondary small text-center my-4">Aucune candidature</p>
                )}

                {colonne.map((c) => (
                  <CandidatureCard
                    key={c.id}
                    candidature={c}
                    peutReculer={statut !== STATUTS[0]}
                    peutAvancer={statut !== STATUTS[STATUTS.length - 1]}
                    onDeplacer={(sens) => deplacer(c, sens)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
