import { notFound } from "next/navigation";
import ActionsCandidature from "@/components/ActionsCandidature";
import Avatar from "@/components/Avatar";
import Badge from "@/components/Badge";
import FilAriane from "@/components/FilAriane";
import { getCandidature } from "@/lib/api";
import { formaterDate } from "@/lib/constantes";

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

  const infos = [
    { label: "Contrat", valeur: candidature.type },
    { label: "Lieu", valeur: candidature.lieu || "—" },
    { label: "Date de candidature", valeur: formaterDate(candidature.date) },
  ];

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <FilAriane liens={[{ href: "/", label: "Accueil" }, { href: "/candidatures", label: "Tableau" }, { label: candidature.entreprise }]} />

      <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:p-8">
          <Avatar nom={candidature.entreprise} grand />
          <div className="flex-1">
            <Badge statut={candidature.statut} />
            <h1 className="mt-2 text-3xl font-extrabold">{candidature.entreprise}</h1>
            <p className="mt-1 text-lg text-slate-500">{candidature.poste}</p>
          </div>
        </div>

        <div className="grid gap-3 px-6 sm:grid-cols-3 sm:px-8">
          {infos.map((info) => (
            <div key={info.label} className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{info.label}</p>
              <p className="mt-1 font-semibold">{info.valeur}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4 p-6 sm:p-8">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Notes</h2>
            <p className="mt-1 text-slate-700">{candidature.notes || "Aucune note pour l'instant."}</p>
          </div>
          {candidature.lien && (
            <a href={candidature.lien} target="_blank" rel="noreferrer" className="inline-block text-sm font-semibold text-indigo-600 hover:underline">
              Voir l&apos;annonce ↗
            </a>
          )}
        </div>

        <div className="border-t border-slate-100 bg-slate-50 px-6 py-4 sm:px-8">
          <ActionsCandidature id={candidature.id} />
        </div>
      </article>
    </main>
  );
}
