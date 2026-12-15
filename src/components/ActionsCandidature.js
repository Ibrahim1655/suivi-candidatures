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
      <div className="alert alert-warning d-flex align-items-center justify-content-between mb-0">
        <span>Supprimer définitivement cette candidature ?</span>
        <div className="d-flex gap-2">
          <button className="btn btn-sm btn-outline-secondary" onClick={() => setConfirmation(false)}>Annuler</button>
          <button className="btn btn-sm btn-danger" onClick={supprimer}>Supprimer</button>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex gap-2">
      <Link href={`/candidatures/${id}/modifier`} className="btn btn-primary">Modifier</Link>
      <button className="btn btn-outline-danger" onClick={() => setConfirmation(true)}>Supprimer</button>
    </div>
  );
}
