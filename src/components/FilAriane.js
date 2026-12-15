import Link from "next/link";

// Props : liens (tableau de { href, label }), le dernier élément est la page courante
export default function FilAriane({ liens }) {
  return (
    <nav aria-label="Fil d'Ariane" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
        {liens.map((lien, index) => (
          <li key={lien.label} className="flex items-center gap-2">
            {index > 0 && <span className="text-slate-300">/</span>}
            {lien.href ? (
              <Link href={lien.href} className="hover:text-indigo-600">{lien.label}</Link>
            ) : (
              <span aria-current="page" className="font-medium text-slate-900">{lien.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
