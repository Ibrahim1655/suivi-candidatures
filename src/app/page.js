import Link from "next/link";
import { getCandidatures } from "@/lib/api";
import { STATUTS, STYLES } from "@/lib/constantes";

export default async function HomePage() {
  const candidatures = await getCandidatures();

  const envoyees = candidatures.filter((c) => c.statut !== "À postuler");
  const entretiens = candidatures.filter((c) => c.statut === "Entretien" || c.statut === "Offre");
  const tauxEntretien = envoyees.length
    ? Math.round((entretiens.length / envoyees.length) * 100)
    : 0;

  const indicateurs = [
    { titre: "Candidatures suivies", valeur: candidatures.length, icone: "📋", couleur: "bg-slate-100" },
    { titre: "Envoyées", valeur: envoyees.length, icone: "✉️", couleur: "bg-indigo-50" },
    { titre: "Taux d'entretien", valeur: `${tauxEntretien} %`, icone: "💬", couleur: "bg-amber-50" },
    { titre: "Offres reçues", valeur: candidatures.filter((c) => c.statut === "Offre").length, icone: "🎉", couleur: "bg-emerald-50" },
  ];

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 px-8 py-12 text-white shadow-xl shadow-indigo-600/20 sm:px-12">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-200">Stage & alternance 2027</p>
        <h1 className="mt-3 max-w-xl text-4xl font-extrabold sm:text-5xl">Suivi de candidatures</h1>
        <p className="mt-4 max-w-xl text-lg text-indigo-100">
          Ajoutez vos candidatures et faites-les avancer de colonne en colonne, jusqu&apos;à l&apos;offre.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/candidatures" className="btn bg-white text-indigo-700 shadow-sm hover:bg-indigo-50">
            Voir le tableau →
          </Link>
          <Link href="/candidatures/nouvelle" className="btn border border-white/30 text-white hover:bg-white/10">
            Ajouter une candidature
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {indicateurs.map((i) => (
          <div key={i.titre} className="rounded-2xl border border-slate-200 bg-white p-5">
            <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${i.couleur}`}>{i.icone}</span>
            <p className="mt-4 text-sm text-slate-500">{i.titre}</p>
            <p className="mt-1 text-3xl font-bold tabular-nums">{i.valeur}</p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold">Répartition par statut</h2>
        <ul className="mt-5 space-y-4">
          {STATUTS.map((statut) => {
            const nombre = candidatures.filter((c) => c.statut === statut).length;
            const pourcentage = candidatures.length ? (nombre / candidatures.length) * 100 : 0;
            return (
              <li key={statut} className="grid grid-cols-[7rem_1fr_2rem] items-center gap-4 text-sm">
                <span className="flex items-center gap-2 text-slate-600">
                  <span className={`h-2 w-2 rounded-full ${STYLES[statut].point}`} />
                  {statut}
                </span>
                <span className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <span className={`block h-full rounded-full ${STYLES[statut].barre}`} style={{ width: `${pourcentage}%` }} />
                </span>
                <span className="text-right font-semibold tabular-nums">{nombre}</span>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
