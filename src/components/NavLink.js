"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Lien de navigation mis en évidence quand on est sur la page correspondante
export default function NavLink({ href, children }) {
  const pathname = usePathname();
  const actif = pathname === href;

  return (
    <Link
      href={href}
      className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
        actif ? "bg-indigo-50 text-indigo-700" : "text-slate-500 hover:text-slate-900"
      }`}
    >
      {children}
    </Link>
  );
}
