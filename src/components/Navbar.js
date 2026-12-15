import Link from "next/link";
import NavLink from "@/components/NavLink";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 text-white">
            C
          </span>
          Candidatures
        </Link>
        <div className="flex gap-1">
          <NavLink href="/">Accueil</NavLink>
          <NavLink href="/candidatures">Tableau</NavLink>
          <NavLink href="/candidatures/nouvelle">Ajouter</NavLink>
        </div>
      </div>
    </nav>
  );
}
