"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { STATUTS, TYPES } from "@/lib/constantes";

const VIDE = {
  entreprise: "",
  poste: "",
  type: "Stage",
  statut: "À postuler",
  lieu: "",
  lien: "",
  date: "",
  notes: "",
};

// Props : candidature (optionnelle). Si elle est fournie, le formulaire sert à la modifier.
export default function FormulaireCandidature({ candidature }) {
  const router = useRouter();
  const [valeurs, setValeurs] = useState(candidature ?? VIDE);
  const [erreurs, setErreurs] = useState({});
  const [envoi, setEnvoi] = useState(false);

  // Un seul gestionnaire pour tous les champs, grâce à l'attribut name
  function modifier(e) {
    setValeurs({ ...valeurs, [e.target.name]: e.target.value });
  }

  async function enregistrer(e) {
    e.preventDefault();
    setEnvoi(true);

    const url = candidature ? `/api/candidatures/${candidature.id}` : "/api/candidatures";
    const reponse = await fetch(url, {
      method: candidature ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(valeurs),
    });

    setEnvoi(false);
    if (!reponse.ok) {
      const resultat = await reponse.json();
      setErreurs(resultat.erreurs ?? { general: resultat.message });
      return;
    }

    const enregistree = await reponse.json();
    router.push(`/candidatures/${enregistree.id}`);
    router.refresh();
  }

  const classeChamp = (nom) => `form-control ${erreurs[nom] ? "is-invalid" : ""}`;

  return (
    <form onSubmit={enregistrer} noValidate className="card shadow-sm">
      <div className="card-body row g-3">
        {erreurs.general && <div className="alert alert-danger">{erreurs.general}</div>}

        <div className="col-md-6">
          <label htmlFor="entreprise" className="form-label">Entreprise *</label>
          <input id="entreprise" name="entreprise" className={classeChamp("entreprise")} value={valeurs.entreprise} onChange={modifier} />
          <div className="invalid-feedback">{erreurs.entreprise}</div>
        </div>
        <div className="col-md-6">
          <label htmlFor="poste" className="form-label">Poste *</label>
          <input id="poste" name="poste" className={classeChamp("poste")} value={valeurs.poste} onChange={modifier} />
          <div className="invalid-feedback">{erreurs.poste}</div>
        </div>

        <div className="col-md-4">
          <label htmlFor="type" className="form-label">Type de contrat</label>
          <select id="type" name="type" className="form-select" value={valeurs.type} onChange={modifier}>
            {TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="col-md-4">
          <label htmlFor="statut" className="form-label">Statut</label>
          <select id="statut" name="statut" className="form-select" value={valeurs.statut} onChange={modifier}>
            {STATUTS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="col-md-4">
          <label htmlFor="date" className="form-label">Date de candidature</label>
          <input id="date" type="date" name="date" className="form-control" value={valeurs.date} onChange={modifier} />
        </div>

        <div className="col-md-6">
          <label htmlFor="lieu" className="form-label">Lieu</label>
          <input id="lieu" name="lieu" className="form-control" value={valeurs.lieu} onChange={modifier} />
        </div>
        <div className="col-md-6">
          <label htmlFor="lien" className="form-label">Lien de l&apos;offre</label>
          <input id="lien" type="url" name="lien" placeholder="https://" className="form-control" value={valeurs.lien} onChange={modifier} />
        </div>

        <div className="col-12">
          <label htmlFor="notes" className="form-label">Notes</label>
          <textarea id="notes" name="notes" rows={3} className="form-control" value={valeurs.notes} onChange={modifier} />
        </div>
      </div>
      <div className="card-footer bg-white d-flex justify-content-end gap-2">
        <button type="button" className="btn btn-outline-secondary" onClick={() => router.back()}>
          Annuler
        </button>
        <button type="submit" className="btn btn-primary" disabled={envoi}>
          {envoi ? "Enregistrement…" : "Enregistrer"}
        </button>
      </div>
    </form>
  );
}
