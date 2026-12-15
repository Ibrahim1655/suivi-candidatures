"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Lien de navigation mis en évidence quand on est sur la page correspondante
export default function NavLink({ href, children }) {
  const pathname = usePathname();
  const actif = pathname === href;

  return (
    <Link href={href} className={`nav-link ${actif ? "active fw-semibold" : ""}`}>
      {children}
    </Link>
  );
}
