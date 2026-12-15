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

  const classeChamp = (nom) => `champ ${erreurs[nom] ? "champ-erreur" : ""}`;
  const label = "mb-1.5 block text-sm font-semibold text-slate-700";
  const messageErreur = (nom) =>
    erreurs[nom] && <p className="mt-1.5 text-xs font-medium text-rose-600">{erreurs[nom]}</p>;

  return (
    <form onSubmit={enregistrer} noValidate className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-6 sm:p-8">
        {erreurs.general && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 sm:col-span-6">{erreurs.general}</div>
        )}

        <div className="sm:col-span-3">
          <label htmlFor="entreprise" className={label}>Entreprise *</label>
          <input id="entreprise" name="entreprise" placeholder="Ex. Nova Banque" className={classeChamp("entreprise")} value={valeurs.entreprise} onChange={modifier} />
          {messageErreur("entreprise")}
        </div>
        <div className="sm:col-span-3">
          <label htmlFor="poste" className={label}>Poste *</label>
          <input id="poste" name="poste" placeholder="Ex. Développeur React" className={classeChamp("poste")} value={valeurs.poste} onChange={modifier} />
          {messageErreur("poste")}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="type" className={label}>Type de contrat</label>
          <select id="type" name="type" className="champ" value={valeurs.type} onChange={modifier}>
            {TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="statut" className={label}>Statut</label>
          <select id="statut" name="statut" className="champ" value={valeurs.statut} onChange={modifier}>
            {STATUTS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="date" className={label}>Date de candidature</label>
          <input id="date" type="date" name="date" className="champ" value={valeurs.date} onChange={modifier} />
        </div>

        <div className="sm:col-span-3">
          <label htmlFor="lieu" className={label}>Lieu</label>
          <input id="lieu" name="lieu" placeholder="Ex. Paris 9e" className="champ" value={valeurs.lieu} onChange={modifier} />
        </div>
        <div className="sm:col-span-3">
          <label htmlFor="lien" className={label}>Lien de l&apos;offre</label>
          <input id="lien" type="url" name="lien" placeholder="https://" className="champ" value={valeurs.lien} onChange={modifier} />
        </div>

        <div className="sm:col-span-6">
          <label htmlFor="notes" className={label}>Notes</label>
          <textarea id="notes" name="notes" rows={4} placeholder="Contact, date de relance, points à préparer…" className="champ" value={valeurs.notes} onChange={modifier} />
        </div>
      </div>
      <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50 px-6 py-4 sm:px-8">
        <button type="button" className="btn btn-secondaire" onClick={() => router.back()}>
          Annuler
        </button>
        <button type="submit" className="btn btn-primaire" disabled={envoi}>
          {envoi ? "Enregistrement…" : "Enregistrer"}
        </button>
      </div>
    </form>
  );
}
