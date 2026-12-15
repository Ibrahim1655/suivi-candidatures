"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

// Boutons de la fiche : modifier et supprimer
export default function ActionsCandidature({ id }) {
  const router = useRouter();
  const [confirmation, setConfirmation] = useState(false);

  async function supprimer() {
    const reponse = await fetch(`/api/candidatures/${id}`, { method: "DELETE" });
    if (reponse.ok) {
      router.push("/candidatures");
      router.refresh();
    }
  }

  if (confirmation) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
        <span>Supprimer définitivement cette candidature ?</span>
        <div className="flex gap-2">
          <button className="btn btn-secondaire py-1.5" onClick={() => setConfirmation(false)}>Annuler</button>
          <button className="btn bg-rose-600 py-1.5 text-white hover:bg-rose-500" onClick={supprimer}>Supprimer</button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-2">
      <Link href={`/candidatures/${id}/modifier`} className="btn btn-primaire">Modifier</Link>
      <button className="btn btn-danger" onClick={() => setConfirmation(true)}>Supprimer</button>
    </div>
  );
}
