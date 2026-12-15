import Link from "next/link";
import Avatar from "@/components/Avatar";
import { STYLES, formaterDate } from "@/lib/constantes";

const classeFleche =
  "flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 disabled:pointer-events-none disabled:opacity-30";

// Props : candidature, peutReculer, peutAvancer, onDeplacer(sens)
export default function CandidatureCard({ candidature, peutReculer, peutAvancer, onDeplacer }) {
  return (
    <article
      className={`group relative rounded-xl border border-l-4 border-slate-200 bg-white p-3.5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/70 ${STYLES[candidature.statut].bordure}`}
    >
      <div className="flex gap-3">
        <Avatar nom={candidature.entreprise} />
        <div className="min-w-0">
          <h3 className="truncate font-bold leading-tight">
            {/* Le pseudo-élément rend toute la carte cliquable */}
            <Link href={`/candidatures/${candidature.id}`} className="after:absolute after:inset-0">
              {candidature.entreprise}
            </Link>
          </h3>
          <p className="mt-0.5 text-sm leading-snug text-slate-500">{candidature.poste}</p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
        <span
          className={`rounded-md px-2 py-0.5 font-semibold ${
            candidature.type === "Stage" ? "bg-sky-50 text-sky-700" : "bg-violet-50 text-violet-700"
          }`}
        >
          {candidature.type}
        </span>
        {candidature.lieu && <span className="text-slate-500">📍 {candidature.lieu}</span>}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
        <span className="text-xs text-slate-400">
          {candidature.date && candidature.statut !== "À postuler" ? formaterDate(candidature.date) : "Pas encore envoyée"}
        </span>
        {/* relative z-10 : les boutons restent cliquables au-dessus du lien */}
        <div className="relative z-10 flex gap-1">
          <button className={classeFleche} disabled={!peutReculer} onClick={() => onDeplacer(-1)} aria-label="Statut précédent">
            ←
          </button>
          <button className={classeFleche} disabled={!peutAvancer} onClick={() => onDeplacer(1)} aria-label="Statut suivant">
            →
          </button>
        </div>
      </div>
    </article>
  );
}
