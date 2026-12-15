"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import CandidatureCard from "@/components/CandidatureCard";
import { STATUTS, STYLES, TYPES } from "@/lib/constantes";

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
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="sm:w-80">
          <input
            type="search"
            className="champ"
            placeholder="Rechercher une entreprise ou un poste…"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </div>
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
          {["Tous", ...TYPES].map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition ${
                type === t ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              {t === "Tous" ? "Tout" : t}
            </button>
          ))}
        </div>
        <span className="text-sm text-slate-500 sm:ml-auto">{affichees.length} candidature(s)</span>
      </div>

      {erreur && <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{erreur}</div>}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 xl:grid-cols-5">
        {STATUTS.map((statut) => {
          const colonne = affichees.filter((c) => c.statut === statut);
          return (
            <section key={statut} className="flex min-h-64 flex-col rounded-2xl bg-slate-100/80 p-3">
              <header className="mb-3 flex items-center gap-2 px-1">
                <span className={`h-2.5 w-2.5 rounded-full ${STYLES[statut].point}`} />
                <h2 className="text-sm font-bold">{statut}</h2>
                <span className="ml-auto rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-slate-500">
                  {colonne.length}
                </span>
              </header>

              <div className="flex flex-1 flex-col gap-2.5">
                {colonne.length === 0 && (
                  <p className="flex flex-1 items-center justify-center rounded-xl border-2 border-dashed border-slate-200 text-sm text-slate-400">
                    Aucune candidature
                  </p>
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
            </section>
          );
        })}
      </div>
    </>
  );
}
